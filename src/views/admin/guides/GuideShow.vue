<template>
    <Skeleton :loading="skeletonLoading" :count="12"></Skeleton>  
      <div class="card mb-5 mb-md-5">
        <div class="card-body pt-9 pb-9">
            <div class="d-sm-flex flex-sm-stack">
                <div class="me-5 mb-5 mb-sm-0">
                    <div class="card-title"><h5 class="fw-bold">Responsible name</h5></div>
                    <div class="text-gray-600 fw-semobold fs-6"> Cleber Henrique Santiago </div>
                </div>
                <div class="me-5 mb-5 mb-sm-0">
                    <div class="card-title"><h5 class="fw-bold">E-mail</h5></div>
                    <div class="text-gray-600 fw-semobold fs-6">contato@smartlead.com.br</div>
                </div>
                <div class="me-5 mb-5 mb-sm-0">
                    <div class="card-title"><h5 class="fw-bold">Phone</h5></div>
                    <div class="text-gray-600 fw-semobold fs-6"> (11) 4040-2016 </div>
                </div>
                <div class="me-5 mb-5 mb-sm-0">
                    <div class="card-title"><h5 class="fw-bold">Address</h5></div>
                    <div class="text-gray-600 fw-semobold fs-6">Av.Paulista, 1234, São Paulo - SP</div>
                </div>
                <div class="">
                    <a :href="`/${actionEdit}/${companyId}`" title="Edit" class="btn btn-icon btn-sm btn-primary me-2"><i class="bi bi-pencil fw-bold fs-3"></i></a>
                </div>
            </div>
        </div>
      </div>
    
      <ToolbarDatatable 
        @search-datatable="searchItems"
        :actionNew="`${actionNew}`"
        placeHolder="Search Vouchers"
        buttonTitle="New voucher"
        aditionaClass="mt-4 mb-9"
        toolbarTitleDatatable="Vouchers available"
        />    
        <div class="card bg-transparent">
          <div class="card-body p-0 ">       
            <Datatable
              @on-sort="sort"
              :data="tableData"
              :header="tableHeader"
              :enable-items-per-page-dropdown="true"
              :checkbox-enabled="false"
              checkbox-label="id"
            >
              <template v-slot:voucherTitle="{ row: voucher }">
                {{ voucher.voucherTitle }}
              </template>
              <template v-slot:_totalGuides="{ row: voucher }">
                <a href="#" class="text-gray-600 text-hover-primary mb-1">
                  {{ voucher._totalGuides }}
                </a>
              </template>
              <template v-slot:_totalUsedVouchers="{ row: voucher }">
                {{ voucher._totalUsedVouchers }}
              </template>          
              <template v-slot:actions="{ row: voucher }">
                <button @click="openModal(voucher.voucherId)"  title="View" class="btn btn-icon btn-sm btn-primary me-2" data-bs-toggle="modal" data-bs-target="#voucherPeriods" ><i class="bi bi-eye fw-bold fs-3"></i></button>
                <a :href="`${actionVoucherEdit}/${voucher.voucherId}`" title="Edit" class="btn btn-icon btn-sm btn-primary me-2"><i class="bi bi-pencil fw-bold fs-3"></i></a>
                <button @click="confirmDelete(voucher.voucherId)" title="Delete" class="btn btn-icon btn-sm btn-primary"><i class="bi bi-trash fw-bold fs-3"></i></button>
              </template>
            </Datatable>
          </div>
        </div>
            <ModalVoucherPeriods
                :prepareModal="prepareModal"
                :voucherCompany="voucherInfo"
            />
    </template>
    
    <script lang="ts">
      import { defineComponent, ref, onBeforeMount, computed} from "vue";
      import { useCompanyStore , type Company} from "@/stores/admin/company";
      import { useVoucherStore , type Voucher} from "@/stores/admin/voucher";
      import { useRoute } from "vue-router";
      import Datatable from "@/components/kt-datatable/KTDataTable.vue";
      import type { Sort } from "@/components/kt-datatable//table-partials/models";
      import Skeleton from "@/components/skeleton/SkeletonForm.vue";
      import ToolbarDatatable from "@/components/kt-datatable/ToolbarDatatable.vue"
      import Swal from "sweetalert2/dist/sweetalert2.js";
      import { useSearchItems, useSort } from "@/composables/Datatable";
      import ModalVoucherPeriods from "@/components/modals/admin/VoucherPeriods.vue";
    
      export default defineComponent({
        name: "company-show",
        props:{
          actionNew:String,
          voucherCompany:Object,
          prepareModal:Boolean
        },
        components:{
          Skeleton,
          Datatable,
          ToolbarDatatable,
          ModalVoucherPeriods,
        },
        setup() {
          const skeletonLoading = ref(true);
          const route = useRoute();  
          const tableHeader = computed(() => [
            {
              columnName: "Title",
              columnLabel: "voucherTitle",
              sortEnabled: true,
              columnWidth: 175,
            },
            {
              columnName: "Linked Guides",
              columnLabel: "_totalGuides",
              sortEnabled: true,
              columnWidth: 175,
            },
            {
              columnName: "Used",
              columnLabel: "_totalUsedVouchers",
              sortEnabled: true,
              columnWidth: 230,
            },
            {
              columnName: "",
              columnLabel: "actions",
              sortEnabled: false,
              columnWidth: 135,
            },
          ]);
          const companyStore = useCompanyStore();
          const voucherStore = useVoucherStore();
          const companyId = ref(route.params.companyId);
          const prepareModal = ref();
          const voucherInfo = ref();
    
          /* Begin Actions Buttons */
          const actionNew = ref(route.meta.actionNewRegister);
          const actionEdit = ref(route.meta.actionEditRegister);
          const actionShow = ref(route.meta.actionShowRegister);
          const actionVoucherEdit = ref(route.meta.actionVoucherEditRegister);
          /* End Actions Buttons */
    
          const tableData = ref<Array<Company>>([]);
          const initcompanies = ref<Array<Company>>([]);  
    
          onBeforeMount(async () => {        
            try {
              /* Begin Load Company byId */
              const company = await companyStore.getCompanyById(companyId.value);
              tableData.value = company.company.companyVouchers;
              initcompanies.value.splice(0, tableData.value.length, ...tableData.value);
              /* End Load Company byId */        
              skeletonLoading.value=false;
            }finally{}
          })
    
          const openModal = (voucherId) => {
            prepareModal.value = true;
            showVoucherPeriods(voucherId);
          }
    
          const showVoucherPeriods = async (voucherId)  => {
            const voucher = await voucherStore.getVoucherById(voucherId);
            voucherInfo.value = voucher;
            prepareModal.value = false;
          }
    
          const confirmDelete = (voucherId) => {
            Swal.fire({
              title: 'Are you sure?',
              text: "You won't be able to revert this!",
              icon: 'warning',
              showCancelButton: true,
              confirmButtonColor: '#7059d9',
              cancelButtonColor: '#f1416c',
              confirmButtonText: 'Yes, delete it!'
            }).then((result) => {
              if (result.isConfirmed) {
                  //Delete Voucher
                  voucherStore.deleteVoucher(voucherId);
                  for (let i = 0; i < tableData.value.length; i++) {
                    if (tableData.value[i].voucherId === voucherId) {
                      tableData.value.splice(i, 1);
                    }
                  }
                  //Success
                  Swal.fire(
                    'Deleted!',
                    'Voucher has been deleted.',
                    'success'
                    )
              }
            })
          }
    
          const searchItems = (search) => {
            let results: Array<Company> = []
            useSearchItems(search, results, tableData, initcompanies, ['voucherTitle']);
          };  
     
          const sort = (sort: Sort) => {
            useSort(sort, tableData)
          };
    
          return{
            skeletonLoading,
            companyId,
            actionNew,
            actionEdit,
            actionShow,
            actionVoucherEdit,
            confirmDelete,
            tableData,
            tableHeader,
            searchItems,
            sort,
            showVoucherPeriods,
            openModal,
            voucherInfo,
            prepareModal
          }
    
        }
    
    });
    
    </script>