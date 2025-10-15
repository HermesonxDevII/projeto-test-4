<template>
  <Skeleton :loading="skeletonLoading" :count="2"></Skeleton>  
  
  <ToolbarDatatable 
    v-show="!skeletonLoading" 
    @search-datatable="searchItems"
    :actionNew="`${actionNew}`"
    :dropDownToolData="guidesFilterStatus"
    :dropDownPlaceHolder="t('selectOneOrMoreGuides')"
    :type-select="'single'"
    :disabledSelect="disabledSelectToUpdate"
    @dropdown-search="dropDownSearchItems"   
    :placeHolder="t('searchGuides')" 
    :buttonTitle="t('addNew')"   
  /> 

  <div class="card bg-transparent" v-if="!skeletonLoading">
    <div class="card-body p-0 ">
      <Datatable
        @on-sort="sort"
        :data="tableData"
        @on-items-select="onItemSelect"
        :header="tableHeader"
        :enable-items-per-page-dropdown="true"
        :checkbox-enabled="true"
        checkbox-label="guideId"
        :loading="loading"
        :total="totalItems"
        :items-per-page="perPage"
        :current-page="currentPage"
        @page-change="pageChange"
        @on-items-per-page-change="perPageChange"
        :selectedIdsCheckboxeDatatable="selectedIdsCheckboxeDatatable"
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
        <template v-slot:statusGuide="{ row: guide }">
          <span
            class="badge"
            :class="{
              'text-danger': guide.statusGuide === 'Inativo',
              'text-success': guide.statusGuide === 'Público',
              'text-secondary': guide.statusGuide === 'Não listado'
            }"
          >
            {{ guide.statusGuide }}
          </span>
        </template>
        <template v-slot:_vouchers="{ row: guide }">
          <a href="#" class="text-gray-600 text-hover-primary mb-1">
            {{ guide._vouchers }}
          </a>
        </template>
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
          <a :href="SITE_URL +'guias/'+ guide.guideUrl" target="_blank"  title="View" class="btn btn-icon btn-sm btn-primary me-2"><i class="bi bi-eye fw-bold fs-3"></i></a>
          <a :href="`${actionEdit}/${guide.guideId}`"  title="Edit" class="btn btn-icon btn-sm btn-primary me-2"><i class="bi bi-pencil fw-bold fs-3"></i></a>
          <button @click="confirmDelete(guide.guideId)"  title="Delete" class="btn btn-icon btn-sm btn-primary"><i class="bi bi-trash fw-bold fs-3"></i></button>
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
  import { useGuideStore, type Guide } from "@/stores/admin/guide";
  import { useSearchItems, useSort } from "@/composables/Datatable";
  import { useI18n } from "vue-i18n";
  import {useToast} from 'vue-toast-notification';
  import 'vue-toast-notification/dist/theme-sugar.css';
  
  export default defineComponent({
    name: "guides-listing",
    components: {
      Datatable,
      Skeleton,
      ToolbarDatatable
    },
    props:{
      actionNew:String,
      loading:Boolean,
      selectedIdsCheckboxeDatatable:Array
    },
    setup() {
      const { t } = useI18n();
      const skeletonLoading = ref<boolean>(true);
      const SITE_URL = import.meta.env.VITE_APP_SITE_URL;
      const route = useRoute(); 

      const toast = useToast();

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
        }, 
        {
          columnName: t("categories"),
          columnLabel: "guideCategories",
          sortEnabled: true,
          columnWidth: 175,
        },
        {
          columnName: t("status"),
          columnLabel: "statusGuide",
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
   
      const selectedIds = ref<Array<string>>([]);  
      const tableData = ref<Array<Guide>>([]);
      const initguides = ref<Array<Guide>>([]);
      const totalItems = ref();
      const currentPage = ref<number>(1);
      const perPage = ref<number>(10);
      const disabledSelectToUpdate = ref<boolean>(true);
      const loading = ref<boolean>(false);
      
      const guidesFilterStatus = ref([
        {value: 'public', label: 'Público'},
        {value: 'unlisted', label: 'Não listado'},
        {value: 'inactive', label: 'Inativo'}
      ]);

      onMounted(async () => {
        try {
          skeletonLoading.value = true;

          const guide = await guideStore.getAllGuides();

          totalItems.value = guide.meta.total;
          tableData.value = guide.data;

          initguides.value.splice(0, tableData.value.length, ...tableData.value);
        } catch (error) {
          console.error('Erro ao carregar os guias:', error);
        } finally {
          skeletonLoading.value = false;
        }
      });

      const onItemSelect = (selectedItems: Array<string>) => {
        selectedIds.value = selectedItems;
  
        if (selectedIds.value.length > 0) {
          disabledSelectToUpdate.value = false
        } else {
          disabledSelectToUpdate.value = true
        }
      };
        
      const search = ref<string>("");
      
      const searchItems = (search: string) => {
        let results: Array<Guide> = []
        let searchableKeys = ["guideTitle"];
        useSearchItems(search, results, tableData, initguides, searchableKeys);
      };  

      const dropDownSearchItems = async (search) => {
        if (search.length === 0) return;

        try {
          loading.value = true

          const res = await guideStore.updateStatusGuides(search, selectedIds.value);

          if (res.status === 200 && res.code === 'OK') {
            const updatedItems = res.data; 

            updatedItems.forEach(updatedGuide => {
              const index = tableData.value.findIndex(item => item.guideId === updatedGuide.guideId);

              if (index !== -1) {
                tableData.value[index] = {
                  ...tableData.value[index],
                  ...updatedGuide,
                };
              }
            });

            toast.success(
              t("successfullySaved"),
              {
                duration: 2000,
                position: "top-right",
                pauseOnHover: true
              }
            );
          }
        } catch (error) {
          loading.value = false
          console.error('Erro ao atualizar os dados dos guias:', error);
        } finally {
          loading.value = false
        }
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
                t('deletedMsgTitle'),
                t('deletedMsgText'),
                'success'
              );
          }
        })
      }
  
      return {
        onItemSelect,
        guidesFilterStatus,
        dropDownSearchItems,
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
        t,
        disabledSelectToUpdate,
        loading
      };
    },
  });
  </script>
  