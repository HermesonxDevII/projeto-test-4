<template>
  <Skeleton :loading="skeletonLoading" :count="2"></Skeleton>   
    <ToolbarDatatable 
    v-show="!skeletonLoading"
    @search-datatable="searchItems"
    :placeHolder="t('searchVouchers')"
    :actionValidateVoucher="true"
    :buttonActionValidateVoucherTitle="t('validateVoucher')"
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
          <template v-slot:voucherTitle="{ row: voucher }">
            {{ voucher.voucherTitle }}
          </template>
          <template v-slot:_totalGuides="{ row: voucher }">
            {{ voucher._totalGuides }}
          </template>
          <template v-slot:_totalUsedVouchers="{ row: voucher }">            
            <ProgressBar
              :title="t('usedVouchers')"
              :percent="voucher._usedPercent"
              :currentValue="voucher._totalUsedVouchers"
              :label="voucher._totalUsedVouchers + '/' + voucher._totalVoucherPurchased"
            />
          </template>
          <template v-slot:actions="{ row: voucher }">
            <div class="text-end me-3">
            <button type="button" @click="openModal(voucher.voucherId)" title="Ver" class="btn btn-icon btn-sm btn-primary me-1" data-bs-toggle="modal" data-bs-target="#voucherPeriods"><i class="bi bi-eye fw-bold fs-3"></i></button>
            </div>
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
  import { computed, defineComponent, onMounted, ref } from "vue";
  import Datatable from "@/components/kt-datatable/KTDataTable.vue";
  import type { Sort } from "@/components/kt-datatable//table-partials/models";
  import { useVoucherStore , type Voucher} from "@/stores/company/voucher";
  import Skeleton from "@/components/skeleton/SkeletonForm.vue";
  import ToolbarDatatable from "@/components/kt-datatable/ToolbarDatatable.vue"
  import { useRoute } from "vue-router";
  import { useSearchItems, useSort } from "@/composables/Datatable"
  import ModalVoucherPeriods from "@/components/modals/admin/VoucherPeriods.vue";
  import ProgressBar from "@/components/progress-bar/ProgressBarComponent.vue";
  import { useI18n } from "vue-i18n";
  
  export default defineComponent({
    name: "vouchers-listing",
    components: {
      Datatable,
      Skeleton,
      ToolbarDatatable,
      ModalVoucherPeriods,
      ProgressBar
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

      /* Begin Actions Buttons */
      const actionShow = ref(route.meta.actionShowRegister);
      /* End Actions Buttons */

      const vouchers = ref();
      const loading = ref(false);
      
      const tableData = ref<Array<Voucher>>([]);
      const initvouchers = ref<Array<Voucher>>([]);   

      onMounted(async () => {        
        try {
          const voucher = await voucherStore.getAllVouchers();
          vouchers.value = voucher.data;
          tableData.value = voucher.data;
          initvouchers.value.splice(0, tableData.value.length, ...tableData.value);
          skeletonLoading.value=false;
        }finally{}
      });     
      
      const searchItems = (search) => {
        let results: Array<Voucher> = []
        let searchableKeys = ["voucherCompany.business_name", "voucherTitle", "voucherDescription"];
        useSearchItems(search, results, tableData, initvouchers, searchableKeys);
      };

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
      
      return {
        actionShow,
        skeletonLoading,
        tableData,
        tableHeader,
        searchItems,
        sort,
        loading,
        prepareModal,
        openModal,
        voucherInfo,
        t
      };
    },
  });
  </script>
  