<template>
  <Skeleton :loading="skeletonLoading" :count="2"></Skeleton>   
  <ToolbarDatatable 
    v-if="!skeletonLoading"
    @search-datatable="searchItems"
    :placeHolder="t('searchCustomers')"  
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
          <template v-slot:customerCreatedAt="{ row: customer }">
            {{ customer.customerCreatedAt }}
          </template>
          <template v-slot:customerName="{ row: customer }">
            <a href="#" class="text-gray-600 text-hover-primary mb-1">
              {{ customer.customerName }}
            </a>
          </template>
          <template v-slot:customerEmail="{ row: customer }">
            {{ customer.customerEmail }}
          </template>
          <template v-slot:_purchasedGuides="{ row: customer }">
            {{ customer._purchasedGuides }}
          </template>
          <template v-slot:_usedVsTotalVouchers="{ row: customer }">
            <ProgressBar
              :title="t('usedVouchers')"
              :percent="customer._usedPercent"
              :currentValue="customer._usedVouchers"
              :label="customer._usedVsTotalVouchers"
            />             
          </template>
          <template v-slot:actions="{ row: customer }">
            <div class="text-end me-3">
              <a :href="`${actionShow}/${customer.customerId}`"  title="View" class="btn btn-icon btn-sm btn-primary me-2"><i class="bi bi-eye fw-bold fs-3"></i></a>
              <a :href="`${actionEdit}/${customer.customerId}`" title="Edit" class="btn btn-icon btn-sm btn-primary me-2"><i class="bi bi-pencil fw-bold fs-3"></i></a>
              <button @click="confirmDelete(customer.customerId)" title="Delete" class="btn btn-icon btn-sm btn-primary me-1"><i class="bi bi-trash fw-bold fs-3"></i></button>
            </div>
          </template>
        </Datatable>
      </div>
    </div>
  </template>
  
  <script lang="ts">
  import { computed, defineComponent, onMounted, ref } from "vue";
  import Datatable from "@/components/kt-datatable/KTDataTable.vue";
  import type { Sort } from "@/components/kt-datatable//table-partials/models";
  import { useCustomerStore , type Customer} from "@/stores/admin/customer";
  import { useSearchItems, useSort } from "@/composables/Datatable";
  import { useRoute } from "vue-router";
  import Swal from "sweetalert2/dist/sweetalert2.js";
  import Skeleton from "@/components/skeleton/SkeletonForm.vue";
  import ToolbarDatatable from "@/components/kt-datatable/ToolbarDatatable.vue"
  import ProgressBar from "@/components/progress-bar/ProgressBarComponent.vue";
  import { useI18n } from "vue-i18n";
  
  export default defineComponent({
    name: "customers-listing",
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

      const tableHeader = computed(() => [
        {
          columnName: t("date"),
          columnLabel: "customerCreatedAt",
          sortEnabled: true,
          columnWidth: 100,
        },
        {
          columnName: t("name"),
          columnLabel: "customerName",
          sortEnabled: true,
          columnWidth: 100,
        },
        {
          columnName: t("email"),
          columnLabel: "customerEmail",
          sortEnabled: true,
          columnWidth: 100,
        },
        {
          columnName: t("guide", 2),
          columnLabel: "_purchasedGuides",
          sortEnabled: true,
          columnWidth: 100,
        },
        {
          columnName: t("voucher", 2),
          columnLabel: "_usedVsTotalVouchers",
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

      const customerStore = useCustomerStore();
      const actionEdit = ref(route.meta.actionEditRegister);
      const actionShow = ref(route.meta.actionShowRegister);
  
      const tableData = ref<Array<Customer>>([]);
      const initcustomers = ref<Array<Customer>>([]);
  
      onMounted(async () => {        
        try {
          const customer = await customerStore.getAllCustomers();
          tableData.value = customer.data;
          initcustomers.value.splice(0, tableData.value.length, ...tableData.value);
          skeletonLoading.value=false;
        }finally{}        
      });
  
      const searchItems = (search) => {
        let results: Array<Customer> = []
        let searchableKeys = ["customerName", "customerEmail"];
        useSearchItems(search, results, tableData, initcustomers, searchableKeys);
      };  
 
      const sort = (sort: Sort) => {
        useSort(sort, tableData)
      };

      const confirmDelete = (customerId) => {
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
              //Delete Customer
              customerStore.deleteCustomer(customerId);

              //Update Datatable data
              for (let i = 0; i < tableData.value.length; i++) {
                if (tableData.value[i].customerId === customerId) {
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
  