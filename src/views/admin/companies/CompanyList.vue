<template>
  <Skeleton :loading="skeletonLoading" :count="2"></Skeleton>   
    <ToolbarDatatable 
      v-if="!skeletonLoading"
      @search-datatable="searchItems"
      :actionNew="`${actionNew}`"
      :placeHolder="t('searchCompanies')"
      :buttonTitle="t('addNew')"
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
          <template v-slot:companyBusinessName="{ row: company }">
            {{ company.companyBusinessName }}
          </template>
          <template v-slot:companyEmail="{ row: company }">
            <a href="#" class="text-gray-600 text-hover-primary mb-1">
              {{ company.companyEmail }}
            </a>
          </template>
          <template v-slot:companyResponsible="{ row: company }">
            {{ company.companyResponsible }}
          </template>
          <template v-slot:companyPhone="{ row: company }">
            +{{ company.companyCountry.countryCode }} {{ company.companyPhone }}
          </template>
          <template v-slot:_totalVouchers="{ row: company }">
            {{ company._totalVouchers }}
          </template>
          <template v-slot:actions="{ row: company }">
            <a :href="`${actionShow}/${company.companyId}`"  title="View" class="btn btn-icon btn-sm btn-primary me-2"><i class="bi bi-eye fw-bold fs-3"></i></a>
            <a :href="`${actionEdit}/${company.companyId}`" title="Edit" class="btn btn-icon btn-sm btn-primary me-2"><i class="bi bi-pencil fw-bold fs-3"></i></a>
            <button @click="confirmDelete(company.companyId)" title="Delete" class="btn btn-icon btn-sm btn-primary"><i class="bi bi-trash fw-bold fs-3"></i></button>
          </template>
        </Datatable>
      </div>
    </div>
  </template>
  
  <script lang="ts">
  import { computed, defineComponent, onMounted, ref } from "vue";
  import Datatable from "@/components/kt-datatable/KTDataTable.vue";
  import type { Sort } from "@/components/kt-datatable//table-partials/models";
  import { useCompanyStore , type Company} from "@/stores/admin/company";
  import Skeleton from "@/components/skeleton/SkeletonForm.vue";
  import ToolbarDatatable from "@/components/kt-datatable/ToolbarDatatable.vue"
  import { useRoute } from "vue-router";
  import Swal from "sweetalert2/dist/sweetalert2.js";
  import { useSearchItems, useSort } from "@/composables/Datatable"
  import { useI18n } from "vue-i18n";
  
  export default defineComponent({
    name: "companies-listing",
    components: {
      Datatable,
      Skeleton,
      ToolbarDatatable,
    },
    props:{
      actionNew:String
    },
    setup() {   
      const { t } = useI18n();
      const skeletonLoading = ref(true);
      const route = useRoute();  
      const tableHeader = computed(() => [
        {
          columnName: t("businessName"),
          columnLabel: "companyBusinessName",
          sortEnabled: true,
          columnWidth: 175,
        },
        {
          columnName: t("responsible"),
          columnLabel: "companyResponsible",
          sortEnabled: true,
          columnWidth: 175,
        },
        {
          columnName: t("email"),
          columnLabel: "companyEmail",
          sortEnabled: true,
          columnWidth: 230,
        },        
        {
          columnName: t("phone"),
          columnLabel: "companyPhone",
          sortEnabled: true,
          columnWidth: 175,
        },
        {
          columnName: t("voucher", 2),
          columnLabel: "_totalVouchers",
          sortEnabled: true,
          columnWidth: 50,
        },
        {
          columnName: "",
          columnLabel: "actions",
          sortEnabled: false,
          columnWidth: 135,
        },
      ]);
      
      const companyStore = useCompanyStore();

      /* Begin Actions Buttons */
      const actionNew = ref(route.meta.actionNewRegister);
      const actionEdit = ref(route.meta.actionEditRegister);
      const actionShow = ref(route.meta.actionShowRegister);
      /* End Actions Buttons */
      
      const tableData = ref<Array<Company>>([]);
      const initcompanies = ref<Array<Company>>([]);       

      onMounted(async () => {        
        try {
          const company = await companyStore.getAllCompanies();
          tableData.value = company.data;
          initcompanies.value.splice(0, tableData.value.length, ...tableData.value);
          skeletonLoading.value=false;
        }finally{}        
      });

      const searchItems = (search) => {
        let results: Array<Company> = []
        let searchableKeys = ["companyBusinessName", "companyResponsible", "companyEmail", "companyCnpj", "companyPhone"];
        useSearchItems(search, results, tableData, initcompanies, searchableKeys);
      };  
 
      const sort = (sort: Sort) => {
        useSort(sort, tableData)
      };

      const confirmDelete = (companyId) => {
        Swal.fire({
          title: t('areYouSure'),
          text: t('deleteRegisterText'),
          icon: 'warning',
          showCancelButton: true,
          confirmButtonColor: '#7059d9',
          cancelButtonColor: '#f1416c',
          cancelButtonText: t('cancel'),
          confirmButtonText: t('deleteRegisterConfirmText')
        }).then((result) => {

          if (result.isConfirmed) {
              //Delete Company
              companyStore.deleteCompany(companyId);

              //Update Datatable data
              for (let i = 0; i < tableData.value.length; i++) {
                if (tableData.value[i].companyId === companyId) {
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
        sort,
        confirmDelete,
        t
      };
    },
  });
  </script>
  