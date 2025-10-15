<template>  
    <Skeleton class="mt-10" :loading="skeletonLoading" :count="1"></Skeleton> 
    <ToolbarDatatable
      v-if="!skeletonLoading"
      :toolbarTitleDatatable="t('customersWhoBought')"
      @search-datatable="searchItems"
      :placeHolder="t('searchVouchers')"
      aditionaClass="mt-4 mb-9"
      :actionValidateVoucher="true"
      :buttonActionValidateVoucherTitle="t('validateVoucher')"
    /> 
    <div class="card bg-"  v-if="!skeletonLoading">
          <div class="card-body p-0 ">
             <!--begin::Option-->
             <div class="d-flex justify-content-end mt-8">
                  <!--begin::Check-->
                  <div
                    class="form-check form-check-custom form-check-solid form-check-light-info form-switch me-10"
                  >
                    <input
                      @change="showAvailable"
                      class="form-check-input w-45px h-30px"
                      type="checkbox"
                      value="true"
                      id="kt_builder_header_fixed_desktop"
                      v-model="checkVoucherAvailable"
                    />
                    <!--begin::Label-->
                    <label
                      class="form-check-label text-gray-800 fw-bold ms-5"
                      for="kt_builder_header_fixed_desktop"
                      >{{ t('viewOnlyAvailable') }}</label
                    >
                    <!--end::Label-->
                  </div>
                  <!--end::Check-->
                </div>

              
            <Datatable             
              :data="tableData"
              :header="tableHeader"
              :enable-items-per-page-dropdown="false"
              :items-per-page-dropdown-enabled="false"
              :checkbox-enabled="false"
              checkbox-label="id"
            >
              <template v-slot:voucherTitle="{ row: order }" >
                {{ order.voucherTitle }}
              </template>
              <template v-slot:status="{ row: order }">
                      <span v-if="order.status == 1" class="badge badge-light-primary">{{ t('usedSingular') }}</span>    
                      <span v-else-if="order.status == 0 && !order.OrderIsExpired" class="badge badge-success">{{ t('available') }}</span>    
                      <span v-else class="badge badge-light-danger">{{ t('overdue') }}</span>  
              </template> 
              <template v-slot:userOperator="{ row: order }" >
                <span v-if="order.userOperator">
                  <small class="text-primary"><i class="bi bi-check text-primary"></i> {{ order.userOperator }}</small><br/>
                  <small class="fs-8 text-gray-400 ps-5">{{ order.usedTime }}</small>
                </span>
                <span v-else>
                  <small>---</small>
                </span>
              </template>
              <template v-slot:actions="{ row: order }">               
                <button @click="openModal(order.voucherId, order.status, order.customerId, order.guideId, order)"  title="View" class="btn btn-icon btn-sm btn-primary float-end me-3" data-bs-toggle="modal" data-bs-target="#voucherStatus" ><i class="bi bi-eye fw-bold fs-3"></i></button>
              </template>
            </Datatable>
          </div>
        </div>
        <ModalVoucherStatus
            :prepareModal="prepareModal"
            :voucherCompany="voucherInfo"
            :statusVoucher="statusVoucher"
        />
      </template>
      
      <script lang="ts">
      import { defineComponent, ref, onBeforeUpdate, watch, computed } from "vue";
      import ToolbarDatatable from "@/components/kt-datatable/ToolbarDatatable.vue";
      import Datatable from "@/components/kt-datatable/KTDataTable.vue";
      import Skeleton from "@/components/skeleton/SkeletonForm.vue";
      import { useRoute } from "vue-router";
      import { useVoucherStore } from "@/stores/company/voucher";
      import ModalVoucherStatus from "@/components/modals/company/ModalVoucherStatus.vue";
      import {useToast} from 'vue-toast-notification';
      import type { Sort } from "@/components/kt-datatable//table-partials/models";
      import { useSearchItems, useSort } from "@/composables/Datatable";
      import { useI18n } from "vue-i18n";

      export default defineComponent({
        name: "order-vouchers-datatable",
        props:{
          guideOrder:{
            type:Object,
            required:false,
            default:{}
          }
        },
        emits:['selected-vouchers', 'on-page-change'],
        components: {
          Datatable,
          ToolbarDatatable,
          Skeleton,
          ModalVoucherStatus
        },
        setup(props) {
          const { t } = useI18n();
          const skeletonLoading = ref(true);
          const route = useRoute(); 
          const tableData = ref([]);
          const initivouchers = ref([]); 
          const voucherInfo = ref();
          const voucherStore = useVoucherStore();            
          const actionShow = ref(route.meta.actionShow);
          const prepareModal = ref();
          const customerInfo = ref();
          const modalContent = ref();
          const checkVoucherAvailable = ref(false);

          onBeforeUpdate(async () => {        
            try {
              /* Begin Load Customer byId */
              const guideOrder = props.guideOrder;
              customerInfo.value = guideOrder;             

              if(!checkVoucherAvailable.value)
                tableData.value = customerInfo.value;
              
              initivouchers.value.splice(0, tableData.value.length, ...tableData.value);
              /* End Load Customer byId */     

              skeletonLoading.value=false;
            }finally{}
          });  

            const statusVoucher = ref(0);

            const openModal = (voucherId, usable, customerId, guideId, order) => {
              prepareModal.value = true;
              statusVoucher.value = usable;
              showVoucherUsableInfo(voucherId, customerId, guideId, order);
            } 

            const showAvailable = (e) => {
              const target = e.target as HTMLInputElement;
              const originalTable = tableData.value;
              if(target.checked)
                tableData.value = tableData.value.filter(item => item['status'] == 0);
              else
                tableData.value = originalTable;                 
            } 

            const toast = useToast();           

            const showVoucherUsableInfo = async (voucherId, customerId, guideId, voucher)  => {
            const voucherUsed = await voucherStore.getVoucherUsableInfo(voucherId, customerId, guideId);

            if(statusVoucher.value == 0)
              voucherInfo.value = {voucher};
            else
              voucherInfo.value = voucherUsed; 
            
            if(voucherUsed.voucher.length == 0) {
              toast.error(          
                  'Ocorreu um erro inesperado, entre em contato com o desenvolvedor',
                  {
                      duration:5000,
                      position:"top-right",
                      pauseOnHover:true
                  }
                ); 
            }
            prepareModal.value = false;
            }

            const searchItems = (search) => {
              let results = []
              let searchableKeys = ["voucherTitle"];
              useSearchItems(search, results, tableData, initivouchers, searchableKeys);
              checkVoucherAvailable.value = false;
            };  
      
            const sort = (sort: Sort) => {
              useSort(sort, tableData)
            };
    
            const tableHeader = computed(() => [
            {
              columnName: t('voucherName'),
              columnLabel: "voucherTitle",
              sortEnabled: true,
              columnWidth: 100,
            },           
            {
              columnName: "Status",
              columnLabel: "status",
              sortEnabled: true,
              columnWidth: 100,
            },  
            {
              columnName: t('validatedBy'),
              columnLabel: "userOperator",
              sortEnabled: true,
              columnWidth: 100,
            }, 
            {
              columnName: "",
              columnLabel: "actions",
              sortEnabled: false,
              columnWidth: 100,
            },
          ]);       
            return {
              actionShow,
              tableData,
              tableHeader,
              skeletonLoading,
              voucherInfo,
              openModal,
              prepareModal,
              statusVoucher,
              searchItems,
              sort,
              modalContent,
              showAvailable,
              checkVoucherAvailable,
              t
            }
    
          }
      });
      </script>
      