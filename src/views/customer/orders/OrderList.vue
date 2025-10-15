<template>
  <Skeleton :loading="skeletonLoading" :count="1"></Skeleton>   

        <ToolbarDatatable 
          v-show="!skeletonLoading"
          placeHolder="Pesquisar guias comprados" 
          @search-datatable="searchItems"
        />   
        <div class="card bg-transparent"  v-if="!skeletonLoading && sid">
                <!--begin::Alert-->
                <div class="alert alert-primary d-flex align-items-center p-5">
                  <!--begin::Icon-->
                  <i class="ki-duotone ki-shield-tick fs-2hx text-primary me-4"><span class="path1"></span><span class="path2"></span></i>
                  <!--end::Icon-->

                  <!--begin::Wrapper-->
                  <div class="d-flex flex-column">
                      <!--begin::Title-->
                      <h4 class="mb-1 text-primary">Pagamento confirmado!</h4>
                      <!--end::Title-->

                      <!--begin::Content-->
                      <span>Seu pagamento foi confirmado com sucesso. Agora você está pronto para economizar e aproveitar as melhores ofertas e descontos especiais em dobro.</span>
                      <!--end::Content-->
                  </div>
                  <!--end::Wrapper-->
              </div>
              <!--end::Alert-->
            </div>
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
              <template v-slot:orderExpiresAt="{ row: order }">
                  {{ order.orderExpiresAt }}
              </template>
              <template v-slot:_usedVsTotalVouchers="{ row: order }">
                <ProgressBar
                title="Cupons utilizados"
                :percent="order._usedPercent"
                :currentValue="order._usedVouchersThisGuide"
                :label="order._usedVouchersThisGuide + '/' + order._guideTotalVouchers"
              />
              </template>     
              <template v-slot:orderStatus="{ row: order }">
                <span class="badge badge-secondary me-1" v-if="order.OrderIsExpired">Vencido</span>
                <span class="badge badge-success" v-if="order._orderStatus == 1">{{ order.orderStatus }}</span>
                <span class="badge badge-warning" v-else-if="order._orderStatus == 2">{{ order.orderStatus }}</span>                
              </template>   
              <template v-slot:actions="{ row: order }">
                <a :href="`${actionShow}/${order.orderId}`"  title="View" class="btn btn-primary float-end me-3">Abrir</a>      
                <a :href="order.OrderPaymentLink" target="_blank"  title="View" class="btn btn-success float-end  me-3" v-if="order._orderStatus == 2">Pagar</a>             
              </template>
            </Datatable>
          </div>
        </div>
  </template>
  
  <script lang="ts">
    import { defineComponent, ref, onBeforeMount, computed} from "vue";
    import ToolbarDatatable from "@/components/kt-datatable/ToolbarDatatable.vue";
    import Datatable from "@/components/kt-datatable/KTDataTable.vue";
    import { useOrderStore, type Order } from "@/stores/customer/order";
    import { useRoute } from "vue-router";
    import Skeleton from "@/components/skeleton/SkeletonForm.vue";
    import type { Sort } from "@/components/kt-datatable//table-partials/models";
    import { useSearchItems, useSort } from "@/composables/Datatable";
    import ProgressBar from "@/components/progress-bar/ProgressBarComponent.vue";
    import { useI18n } from "vue-i18n";
  
    export default defineComponent({
      name: "show-order-datatable",
      components:{
        Skeleton,
        ToolbarDatatable,
        Datatable,
        ProgressBar
      },
      props:{
      },
      setup() {
        const { t } = useI18n();
        const skeletonLoading = ref(true);
        const route = useRoute();  
        const sid = ref(route.query.sid as string);   
        const actionShow = ref(route.meta.actionShow);
        const tableHeader = computed(() => [
          {
            columnName: t("purchasedAt"),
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
            columnName: t("validity"),
            columnLabel: "orderExpiresAt",
            sortEnabled: true,
            columnWidth: 100,
          },
          {
            columnName: t("used"),
            columnLabel: "_usedVsTotalVouchers",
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
          let searchableKeys = ["orderGuideTitle", "orderExpiresAt"];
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
          sid
        }    
      }    
  });
  
  </script>