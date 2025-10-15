<template>
  <Skeleton :loading="skeletonLoading" :count="2"></Skeleton>   
        <ToolbarDatatable 
          v-show="!skeletonLoading"
          :placeHolder="t('searchOrders')" 
          @search-datatable="searchItems"
        />    
        <div class="card bg-transparent"  v-if="!skeletonLoading">
          <div class="card-body p-0 ">                 
            <Datatable             
              :data="tableData"
              @on-sort="sort"
              :header="tableHeader"
              :enable-items-per-page-dropdown="false"
              :checkbox-enabled="false"
              checkbox-label="id"
            >
              <template v-slot:orderCreatedAt="{ row: order }" >
                {{ order.orderCreatedAt }}
              </template>
              <template v-slot:orderGuideTitle="{ row: order }">
                  {{ order.orderGuideTitle }}
              </template>
              <template v-slot:customerName="{ row: order }">
                  {{ order.customerName }}
              </template>
              <template v-slot:customerEmail="{ row: order }">
                  {{ order.customerEmail }}
              </template>
              <template v-slot:orderExpiresAt="{ row: order }">
                {{ order.orderExpiresAt }}
              </template>     
              <template v-slot:orderPrice="{ row: order }">
                {{ new Intl.NumberFormat(
                  order.currency?.currencyCode && order.currency?.currencyCode !== 'brl' ? 'en-US' : 'pt-BR', 
                  { 
                    style: 'currency', 
                    currency: order.currency?.currencyCode || 'BRL' 
                  }
                ).format(order.orderPrice) }}
              </template>     
              <template v-slot:orderStatus="{ row: order }">
                <span class="badge badge-success" v-if="order._orderStatus == 1">{{ order.orderStatus }}</span>
                <span class="badge badge-warning" v-else-if="order._orderStatus == 2 && order.OrderPaymentDetails == null">{{ order.orderStatus }}</span>
                <span :title="order.OrderPaymentDetails " class="badge badge-danger" v-else>Error</span>
              </template>   
              <template v-slot:actions="{ row: order }">
               <a :href="order.receiptUrl" target="_blank"  title="Receipt" class="btn btn-icon btn-sm btn-primary float-end me-3" v-if="order._orderStatus == 1 && order.receiptUrl"><i class="bi bi-receipt fw-bold fs-3"></i></a>   
               <a :href="`${actionShow}/${order.orderId}`"  title="View" class="btn btn-icon btn-sm btn-primary float-end me-3" v-if="order._orderStatus == 1"><i class="bi bi-eye fw-bold fs-3"></i></a>      

               <a :href="order.OrderPaymentLink" target="_blank"   title="Payment Link" class="btn btn-icon btn-sm btn-primary float-end me-3" v-else><i class="bi bi-stripe fw-bold fs-3"></i></a>          
              </template>
            </Datatable>
          </div>
        </div>
  </template>
  
  <script lang="ts">
    import { defineComponent, ref, onBeforeMount, computed} from "vue";
    import ToolbarDatatable from "@/components/kt-datatable/ToolbarDatatable.vue";
    import Datatable from "@/components/kt-datatable/KTDataTable.vue";
    import { useOrderStore, type Order } from "@/stores/admin/order";
    import { useRoute } from "vue-router";
    import Skeleton from "@/components/skeleton/SkeletonForm.vue";
    import type { Sort } from "@/components/kt-datatable//table-partials/models";
    import { useSearchItems, useSort } from "@/composables/Datatable";
    import { useI18n } from "vue-i18n";
  
    export default defineComponent({
      name: "show-order-datatable",
      components:{
        Skeleton,
        ToolbarDatatable,
        Datatable
      },
      props:{
      },
      setup() {
        const { t } = useI18n();
        const skeletonLoading = ref(true);
        const route = useRoute();  
        const actionShow = ref(route.meta.actionShow);
        const tableHeader = computed(() => [
          {
            columnName: t("purchase"),
            columnLabel: "orderCreatedAt",
            sortEnabled: true,
            columnWidth: 100,
          },
          {
            columnName: t("guide"),
            columnLabel: "orderGuideTitle",
            sortEnabled: true,
            columnWidth: 100,
          },
          {
            columnName: t("customer"),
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
            columnName: t("expiresAt"),
            columnLabel: "orderExpiresAt",
            sortEnabled: true,
            columnWidth: 100,
          },
          {
            columnName: t("price"),
            columnLabel: "orderPrice",
            sortEnabled: true,
            columnWidth: 100,
          },
          {
            columnName: "Status",
            columnLabel: "orderStatus",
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

        const searchItems = (search) => {
          let results = []
          let searchableKeys = ["orderGuideTitle","customer.customerName", "customer.customerEmail", "orderExpiresAt"];
          useSearchItems(search, results, tableData, initorders, searchableKeys);
        };  
      
        const sort = (sort: Sort) => {
          useSort(sort, tableData)
        };

        const orderStore = useOrderStore();  
        const tableData = ref<Array<Order>>([]);
        const initorders = ref<Array<Order>>([]); 
  
        onBeforeMount(async () => {        
          try {
            const {data} = await orderStore.getAllOrders();  
            tableData.value = data;

            tableData.value = data.map((order) => ({
            ...order,
            customerName: order.customer?.customerName || '-',
            customerEmail: order.customer?.customerEmail || '-',
          }));

            initorders.value.splice(0, tableData.value.length, ...tableData.value);  
            skeletonLoading.value=false;
          }finally{}
        });   
  
        return{
          skeletonLoading,
          tableData,
          tableHeader,
          actionShow,
          searchItems,
          sort,
          t
        }    
      }    
  });
  
  </script>