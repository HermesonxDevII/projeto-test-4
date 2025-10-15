<template>
  <Skeleton :loading="skeletonLoading" :count="2"></Skeleton>  
  <ToolbarDatatable 
    @search-datatable="searchItems"
    :actionNew="`${actionNew}`"
    :placeHolder="t('searchGuides')" 
    :buttonTitle="t('addNew')"   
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
          :total="totalItems"
          :items-per-page="perPage"
          :current-page="currentPage"
          @page-change="pageChange"
          @on-items-per-page-change="perPageChange"
        >
          <template v-slot:guideTitle="{ row: guide }">
            {{ guide.guideTitle }}
          </template>
          <template v-slot:guidePrice="{ row: guide }">
            {{ new Intl.NumberFormat(
                guide.guideCurrency?.currencyCode && guide.guideCurrency?.currencyCode !== 'brl' ? 'en-US' : 'pt-BR', 
                { 
                  style: 'currency', 
                  currency: guide.guideCurrency?.currencyCode || 'BRL' 
                }
              ).format(guide.guidePrice) }}
          </template>
          <template v-slot:_vouchers="{ row: guide }">
            <a href="#" class="text-gray-600 text-hover-primary mb-1" v-if="guide._createdByPartner">
              {{ guide._vouchers }}
            </a>
            <span class="text-gray-600 text-hover-primary mb-1" v-else>--</span>
          </template>
<!--           <template v-slot:partner="{ row: guide }">
            <span>
              {{ (guide.guidePartner!= null) ? guide.guidePartner.partnerName : "--" }}
            </span>            
          </template> -->
          <template v-slot:guideCategories="{ row: guide }">
            <span v-for="category,item in guide.guideCategories" v-if="guide.guideCategories.length > 0">
              <span   class="badge badge-light-primary me-1">              
                {{ category.categoryName }}
                </span>               
            </span>
            <span v-else>
              --
            </span>
          </template>
          <template v-slot:actions="{ row: guide }">
            <a 
              :href="SITE_URL +'guias/'+ guide.guideUrl" 
              target="_blank"
              title="View"
              class="btn btn-icon btn-sm btn-primary me-2"
            >
              <i class="bi bi-eye fw-bold fs-3"></i>
            </a>
            <a 
              :href="`${actionEdit}/${guide.guideId}`"
              title="Edit"
              class="btn btn-icon btn-sm btn-primary me-2"
              v-if="guide._createdByPartner"
            >
              <i class="bi bi-pencil fw-bold fs-3"></i>
            </a>
            <button 
              title="Delete"
              class="btn btn-icon btn-sm btn-primary"
              v-if="guide._createdByPartner"
              @click="confirmDelete(guide.guideId)"
            >
              <i class="bi bi-trash fw-bold fs-3"></i>
            </button>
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
  import Swal from "sweetalert2/dist/sweetalert2.js";
  import Skeleton from "@/components/skeleton/SkeletonForm.vue";
  import { useRoute } from "vue-router";
  import { useGuideStore, type Guide } from "@/stores/partner/guide";
  import { useSearchItems, useSort } from "@/composables/Datatable";
  import { useI18n } from "vue-i18n";
  
  export default defineComponent({
    name: "guides-listing",
    components: {
      Datatable,
      Skeleton,
      ToolbarDatatable
    },
    props:{
      actionNew:String,
    },
    setup() {
      const { t } = useI18n();
      const skeletonLoading = ref(true);
      const SITE_URL = import.meta.env.VITE_APP_SITE_URL;
      const route = useRoute(); 

      /* Begin Actions Buttons */
      const actionNew = ref(route.meta.actionNewRegister);
      const actionEdit = ref(route.meta.actionEditRegister);
      const actionShow = ref(route.meta.actionShowRegister);
      /* End Actions Buttons */

      const guideStore = useGuideStore();

      const tableHeader = computed(() => [
        {
          columnName: t("guideTitle"),
          columnLabel: "guideTitle",
          sortEnabled: true,
          columnWidth: 175,
        },
        {
          columnName: t("voucher", 2),
          columnLabel: "_vouchers",
          sortEnabled: true,
          columnWidth: 175,
        },/* 
        {
          columnName: "Partner",
          columnLabel: "partner",
          sortEnabled: true,
          columnWidth: 230,
        },  */       
        {
          columnName: t("categories"),
          columnLabel: "guideCategories",
          sortEnabled: true,
          columnWidth: 175,
        },
        {
          columnName: t("price"),
          columnLabel: "guidePrice",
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
   

      const selectedIds = ref<Array<number>>([]);  
      const tableData = ref<Array<Guide>>([]);
      const initguides = ref<Array<Guide>>([]);
      const totalItems = ref();
      const currentPage = ref(1);
      const perPage = ref(10);
  
      onMounted(async () => {
        const guide = await guideStore.getAllGuides();
        totalItems.value = guide.meta.total;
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

      const pageChange = async (page: number) => {
        skeletonLoading.value=true;

        const guide = await guideStore.getAllGuides(page, perPage.value);
        currentPage.value = page;

        tableData.value = guide.data;
        initguides.value.splice(0, tableData.value.length, ...tableData.value);
        skeletonLoading.value=false;
      }

      const perPageChange = (itemsPerPage: number) => {
        perPage.value = itemsPerPage;
        
        pageChange(1);
      }
  
      const confirmDelete = (guideId) => {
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
              //Delete Company
              guideStore.deleteGuide(guideId);

              //Update Datatable data
              for (let i = 0; i < tableData.value.length; i++) {
                if (tableData.value[i].guideId === guideId) {
                  tableData.value.splice(i, 1);
                }
              }
              //Success
              Swal.fire(
                t("deletedMsgTitle"),
                t("deletedMsgText"),
                'success'
              );
          }
        })
      }
  
      return {
        SITE_URL,
        actionNew,
        actionEdit,
        actionShow,
        currentPage,
        pageChange,
        perPage,
        perPageChange,
        skeletonLoading,
        tableData,
        tableHeader,
        totalItems,
        search,
        searchItems,
        selectedIds,
        sort,
        confirmDelete,
        t
      };
    },
  });
  </script>
  