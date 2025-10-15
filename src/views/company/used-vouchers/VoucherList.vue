<template>
  <Skeleton :loading="skeletonLoading" :count="2"></Skeleton>   
    <ToolbarDatatable 
    v-show="!skeletonLoading"
    @search-datatable="searchItems"
    :placeHolder="t('searchVouchers')"
    :actionValidateVoucher="true"
    :buttonActionValidateVoucherTitle="t('validateVoucher')"
    >     
    <!-- Botão de Download CSV -->
    <template #actions>
    <button  :disabled="isLoading" class="btn btn-sm w-sm-125px w-100 fw-bold btn-light-primary p-3 ps-5 pe-5 ms-sm-4 ms-2" @click="downloadVouchersCSV">      
      <span v-if="isLoading">
      <i class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></i>  {{ t('wait') }}
    </span>
    <span v-else>
      <i class="bi bi-download fs-4 me-2"></i> {{ t('export') }}
    </span>
    </button>
  </template>
  </ToolbarDatatable> 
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

          <template v-slot:customerName="{ row: voucher }">
            <span class="fs-6 text-gray-800 fw-semibold">{{ voucher.customerName }}</span><br/>
            <small>{{ voucher.customerEmail }}</small>
          </template>
          <template v-slot:customerCountryName="{ row: voucher }">
            <small>{{ voucher.customerCountryName }}</small>
          </template> 
          <template v-slot:customerPhone="{ row: voucher }">
            <small>{{ voucher.customerPhone }}</small>
          </template> 
          <template v-slot:voucherTitle="{ row: voucher }">
            {{ voucher.voucherTitle }}            
          </template>
          <template v-slot:guideTitle="{ row: voucher }">
            {{ voucher.guideTitle }}
          </template>
          <template v-slot:userOperator="{ row: voucher }">
            <span class="fs-7 text-gray-800 ">{{ voucher.userOperator }}</span><br/>
            <small>{{ voucher.usedTime }}</small>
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
          columnName: t("name"),
          columnLabel: "customerName",
          sortEnabled: true,
          columnWidth: 175,
        },
        {
          columnName: t("country"),
          columnLabel: "customerCountryName",
          sortEnabled: true,
          columnWidth: 100,
        },
        {
          columnName: t("phone"),
          columnLabel: "customerPhone",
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
          columnName: t("guide"),
          columnLabel: "guideTitle",
          sortEnabled: true,
          columnWidth: 175,
        },
        {
          columnName: t("validatedBy"),
          columnLabel: "userOperator",
          sortEnabled: true,
          columnWidth: 175,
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
          const voucher = await voucherStore.getVouchersUsedMyCompany();
          vouchers.value = voucher.data;
          tableData.value = voucher.data;
          initvouchers.value.splice(0, tableData.value.length, ...tableData.value);
          skeletonLoading.value=false;
        }finally{}
      });     
      
      const searchItems = (search) => {
        let results: Array<Voucher> = []
        let searchableKeys = ["customerName", "voucherTitle", "guideTitle", "userOperator", "customerPhone"];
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

      const isLoading = ref(false);

      const downloadVouchersCSV = async () => {
        isLoading.value = true;
        try {
          const csvData = await voucherStore.exportUsedVouchers(); // Obtém os dados do backend

          // Define os cabeçalhos do CSV
          const headers = [
            t("name"),
            t("email"),
            t("country"),
            t("phone"),
            t("title"),
            t("guide"),
            t("validatedBy"),
            t("hour"),
          ].join(","); 

          // Adiciona os dados do backend
          const csvContent = `${headers}\n${csvData}`;

          // Cria o Blob com os cabeçalhos e dados
          const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
          const url = window.URL.createObjectURL(blob);

          // Cria o link de download
          const link = document.createElement("a");
          link.href = url;
          link.setAttribute("download", "vouchers_used.csv");
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        } catch (error) {
          console.error("Error downloading CSV:", error);
        } finally {
          isLoading.value = false;
        }
      };

           
      return {
        actionShow,
        skeletonLoading,
        tableData,
        tableHeader,
        searchItems,
        isLoading,
        downloadVouchersCSV,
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
  