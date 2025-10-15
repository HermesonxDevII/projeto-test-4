<template>
  <Skeleton :loading="skeletonLoading" :count="2"></Skeleton>  
  <ToolbarDatatable 
    @search-datatable="searchItems"
    :placeHolder="t('searchGuides')" 
    :actionValidateVoucher="true"
    :buttonActionValidateVoucherTitle="t('validateVoucher')"
    v-if="!skeletonLoading" 
    /> 

    <div class="card bg-transparent" v-if="!skeletonLoading">
      <div class="card-body p-0 ">
        <Datatable
          @on-sort="sort"
          :data="tableData"
          :header="tableHeader"
          :enable-items-per-page-dropdown="true"
          :checkbox-enabled="false"
          checkbox-label="id"
        >
          <template v-slot:guideTitle="{ row: guide }">
            {{ guide.guideTitle }}
          </template>
          <template v-slot:_usedVouchersVsTotalVouchers="{ row: guide }">
            <ProgressBar
              :title="t('usedVouchers')"
              :percent="guide._usedPercent"
              :currentValue="guide._usedVouchers"
              :label="guide._usedVouchersVsTotalVouchers"
            />              
          </template>
          <template v-slot:actions="{ row: guide }">
            <div class="text-end me-3">
              <a :href="`${actionShow}/${guide.guideId}`" title="View" class="btn btn-icon btn-sm btn-primary me-2"><i class="bi bi-eye fw-bold fs-3"></i></a>
              <a :href="SITE_URL +'guias/'+ guide.guideUrl" target="_blank"  title="View Guide link" class="btn btn-icon btn-sm btn-primary me-2"><i class="bi bi-link-45deg fw-bold fs-3"></i></a>              
            </div>
          </template>
        </Datatable>
      </div>
    </div>
  </template>  
  <script lang="ts">
  import { computed, defineComponent, onMounted, ref } from "vue";
  import Datatable from "@/components/kt-datatable/KTDataTable.vue";
  import ToolbarDatatable from "@/components/kt-datatable/ToolbarDatatable.vue"
  import type { Sort } from "@/components/kt-datatable//table-partials/models";
  import Skeleton from "@/components/skeleton/SkeletonForm.vue";
  import { useRoute } from "vue-router";
  import { useGuideStore, type Guide } from "@/stores/company/guide";
  import { useSearchItems, useSort } from "@/composables/Datatable";
  import ProgressBar from "@/components/progress-bar/ProgressBarComponent.vue";
  import { useI18n } from "vue-i18n";
  
  export default defineComponent({
    name: "guides-listing",
    components: {
      Datatable,
      Skeleton,
      ToolbarDatatable,
      ProgressBar
    },
    setup() {
      const { t } = useI18n();
      const skeletonLoading = ref(true);
      const route = useRoute(); 
      const SITE_URL = import.meta.env.VITE_APP_SITE_URL;

      /* Begin Actions Buttons */
      const actionShow = ref(route.meta.actionShowRegister);
      /* End Actions Buttons */

      const guideStore = useGuideStore();

      const tableHeader = computed(() => [
        {
          columnName: t('title'),
          columnLabel: "guideTitle",
          sortEnabled: true,
          columnWidth: 100,
        },
        {
          columnName: t('used'),
          columnLabel: "_usedVouchersVsTotalVouchers",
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

      const tableData = ref<Array<Guide>>([]);
      const initguides = ref<Array<Guide>>([]);
  
      onMounted(async () => {
        const guide = await guideStore.getAllGuidesByCompany();
        tableData.value = guide.data;
        initguides.value.splice(0, tableData.value.length, ...tableData.value);
        skeletonLoading.value=false;
      });
  
      const search = ref<string>("");
        const searchItems = (search) => {
        let results: Array<Guide> = []
        let searchableKeys = ["guideTitle"];
        useSearchItems(search, results, tableData, initguides, searchableKeys);
      };  

      const sort = (sort: Sort) => {
        useSort(sort, tableData)
      };
   
      return {
        actionShow,
        skeletonLoading,
        tableData,
        tableHeader,
        search,
        searchItems,
        sort,
        SITE_URL,
        t
      };
    },
  });
  </script>
  