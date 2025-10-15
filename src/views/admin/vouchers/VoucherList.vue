<template>
  <Skeleton :loading="skeletonLoading" :count="2"></Skeleton>   
    <ToolbarDatatable 
    v-show="!skeletonLoading"
    @search-datatable="searchItems"
    :actionNew="`${actionNew}`"
    :placeHolder="t('searchVouchers')"
    :dropDownToolData="companies"
    :dropDownPlaceHolder="t('selectOneOrMoreCompanies')"
    @dropdown-search="dropDownSearchItems"    
    :buttonTitle="t('addNew')" 
    />      
    <div class="card bg-transparent" v-show="!skeletonLoading">
      <div class="card-body p-0 ">
        <Datatable
        @on-sort="sort"
          :data="tableData"
          :header="tableHeader"
          :enable-items-per-page-dropdown="true"
          :checkbox-enabled="false"
          checkbox-label="id"
          :loading="loading"
        >
          <template v-slot:voucherCreatedAt="{ row: voucher }">
            {{ voucher.voucherCreatedAt }}
          </template>
          <template v-slot:companyName="{ row: voucher }">
              {{ voucher.companyName }}
          </template>
          <template v-slot:voucherTitle="{ row: voucher }">
            {{ voucher.voucherTitle }}
          </template>
          <template v-slot:_totalGuides="{ row: voucher }">
            {{ voucher._totalGuides }}
          </template>
          <template v-slot:_totalUsedVouchers="{ row: voucher }">
            {{ voucher._totalUsedVouchers }}
          </template>
          <template v-slot:actions="{ row: voucher }">
            <button type="button" @click="openModal(voucher.voucherId)" title="View" class="btn btn-icon btn-sm btn-primary me-2" data-bs-toggle="modal" data-bs-target="#voucherPeriods"><i class="bi bi-eye fw-bold fs-3"></i></button>
            <a :href="`${actionEdit}/${voucher.voucherId}`" title="Edit" class="btn btn-icon btn-sm btn-primary me-2"><i class="bi bi-pencil fw-bold fs-3"></i></a>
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
  import { defineComponent, onMounted, watch, ref, computed } from "vue";
  import Datatable from "@/components/kt-datatable/KTDataTable.vue";
  import type { Sort } from "@/components/kt-datatable//table-partials/models";
  import { useVoucherStore , type Voucher} from "@/stores/admin/voucher";
  import { useCompanyStore , type Company} from "@/stores/admin/company";
  import Skeleton from "@/components/skeleton/SkeletonForm.vue";
  import ToolbarDatatable from "@/components/kt-datatable/ToolbarDatatable.vue"
  import { useRoute } from "vue-router";
  import Swal from "sweetalert2/dist/sweetalert2.js";
  import { useSearchItems, useSort } from "@/composables/Datatable"
  import ModalVoucherPeriods from "@/components/modals/admin/VoucherPeriods.vue";
  import { useI18n } from "vue-i18n";
  
  export default defineComponent({
    name: "vouchers-listing",
    components: {
      Datatable,
      Skeleton,
      ToolbarDatatable,
      ModalVoucherPeriods,
    },
    props:{
      actionNew:String,
      dropDownSearch:Array,
      loading:Boolean,
      prepareModal:Boolean
    },
    setup() {
      const { t } = useI18n();
      const skeletonLoading = ref(true);
      const prepareModal = ref();
      const voucherInfo = ref();
      const route = useRoute();
      const tableHeader = computed(() => [
        {
          columnName: t("date"),
          columnLabel: "voucherCreatedAt",
          sortEnabled: true,
          columnWidth: 175,
        },
        {
          columnName: t("company"),
          columnLabel: "companyName",
          sortEnabled: true,
          columnWidth: 175,
        },
        {
          columnName: t("title"),
          columnLabel: "voucherTitle",
          sortEnabled: true,
          columnWidth: 230,
        },
        {
          columnName: t("guide", 2),
          columnLabel: "_totalGuides",
          sortEnabled: true,
          columnWidth: 175,
        },
        {
          columnName: t("used"),
          columnLabel: "_totalUsedVouchers",
          sortEnabled: true,
          columnWidth: 175,
        },
        {
          columnName: "",
          columnLabel: "actions",
          sortEnabled: false,
          columnWidth: 135,
        },
      ]);
      
      const voucherStore = useVoucherStore();
      const companyStore = useCompanyStore();

      /* Begin Actions Buttons */
      const actionNew = ref(route.meta.actionNewRegister);
      const actionEdit = ref(route.meta.actionEditRegister);
      const actionShow = ref(route.meta.actionShowRegister);
      /* End Actions Buttons */

      const companies = ref();
      const vouchers = ref();
      const loading = ref(false);
      
      const tableData = ref<Array<Voucher>>([]);
      const initvouchers = ref<Array<Voucher>>([]);  
      const filteredVoucher = ref();     

      onMounted(async () => {        
        try {
          const voucher = await voucherStore.getAllVouchers();
          vouchers.value = voucher.data;
          tableData.value = vouchers.value.map((voucher) => ({
            ...voucher,
            companyName: voucher.voucherCompany?.business_name || '-',
          }));
          initvouchers.value.splice(0, tableData.value.length, ...tableData.value);

          //Begin Load dropdown companies
          const allCompanies = await companyStore.getAllCompanies();
          companies.value = allCompanies.data.map(s=>({value:s.companyId, label:s.companyBusinessName}));
          //End Load dropdown companies

          skeletonLoading.value=false;
        }finally{}
      });     
      
      const dropDownSearchItems = async (search) => {
        loading.value=true;
        //Begin Load dropdown search
        if(search.length > 0) {
          filteredVoucher.value = await voucherStore.getVouchersByCompanyId(search);
          tableData.value = filteredVoucher.value.data;
        }else{
          tableData.value = vouchers.value;
        }
        loading.value=false;
        //End Load dropdown search
      }

      const searchItems = (search) => {
        let results: Array<Voucher> = []
        let searchableKeys = ["voucherCompany.business_name", "voucherTitle", "voucherDescription"];
        useSearchItems(search, results, tableData, initvouchers, searchableKeys);
      };

      const tableDataLoad = (data) => {
        return data
      };

      watch(tableData, async (newData, oldData) => {
        tableDataLoad(newData)
      });

      const sort = (sort: Sort) => {
        useSort(sort, tableData)
      };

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
          title: t('areYouSure'),
          text: t('deleteRegisterText'),
          icon: 'warning',
          showCancelButton: true,
          confirmButtonColor: '#7059d9',
          cancelButtonColor: '#f1416c',
          confirmButtonText: t('deleteRegisterConfirmText'),
          cancelButtonText: t('cancel')
        }).then((result) => {

          if (result.isConfirmed) {
              //Delete Register
              voucherStore.deleteVoucher(voucherId);
              //Update Datatable data
              for (let i = 0; i < tableData.value.length; i++) {
                if (tableData.value[i].voucherId === voucherId) {
                  tableData.value.splice(i, 1);
                }
              }
              //Success
              Swal.fire(
                t('deletedMsgTitle'),
                t('deletedMsgText'),
                'success'
                )
          }
        })
      }  
      return {
        actionNew,
        actionEdit,
        actionShow,
        skeletonLoading,
        tableData,
        tableHeader,
        searchItems,
        dropDownSearchItems,
        sort,
        confirmDelete,
        companies,
        loading,
        prepareModal,
        openModal,
        voucherInfo,
        t
      };
    },
  });
  </script>
  