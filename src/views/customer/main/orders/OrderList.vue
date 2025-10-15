<template>
  <Skeleton :loading="skeletonLoading" :count="1"></Skeleton>   

        <ToolbarDatatable 
          v-show="!skeletonLoading"
          :placeHolder="t('searchGuides')" 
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
                      <h4 class="mb-1 text-primary">{{ t('paymentSuccessAlertTitle') }}</h4>
                      <!--end::Title-->

                      <!--begin::Content-->
                      <span>{{ t('paymentSuccessAlertText') }}</span>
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
              <template v-slot:orderPrice="{ row: order }">
                {{ new Intl.NumberFormat(
                  order.currency?.currencyCode && order.currency?.currencyCode !== 'brl' ? 'en-US' : 'pt-BR', 
                  { 
                    style: 'currency', 
                    currency: order.currency?.currencyCode || 'BRL' 
                  }
                ).format(order.orderPrice) }}
              </template>
              <template v-slot:_usedVsTotalVouchers="{ row: order }">
                <ProgressBar
                :title="t('usedVouchers')"
                :percent="order._usedPercent"
                :currentValue="order._usedVouchersThisGuide"
                :label="order._usedVouchersThisGuide + '/' + order._guideTotalVouchers"
              />
              </template>     
              <template v-slot:orderStatus="{ row: order }">
                <span class="badge badge-secondary me-1" v-if="order.OrderIsExpired">{{ t('overdue') }}</span>
                <span class="badge badge-success" v-if="order._orderStatus == 1">{{ t(order.orderStatus) }}</span>
                <span class="badge badge-warning" v-else-if="order._orderStatus == 2">{{ t(order.orderStatus) }}</span>                
              </template>   
              <template v-slot:actions="{ row: order }">
                <div class="d-flex justify-content-center align-items-center gap-5 pe-3">
                  <div v-if="order.isGiftCard">
                    <div :title="`${t('giftGuide')} - ${t('redeemed')}`" v-if="order.giftCardRedeemed">
                      <svg width="24" height="23" viewBox="0 0 24 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1.71811 18.5684C2.30418 18.5684 2.77959 19.0432 2.77959 19.6292C2.77959 20.2153 2.30418 20.6901 1.71811 20.6901C1.13205 20.6901 0.657227 20.2153 0.657227 19.6292C0.657227 19.0432 1.13205 18.5684 1.71811 18.5684Z" fill="#F2D64C"/>
                        <path d="M0.881992 20.2537C0.881992 19.6677 1.35682 19.1928 1.94288 19.1928C2.28222 19.1928 2.58375 19.3526 2.77812 19.6005C2.76273 19.0279 2.29446 18.5684 1.71811 18.5684C1.13205 18.5684 0.657227 19.0432 0.657227 19.6292C0.657227 19.8761 0.74218 20.1026 0.883456 20.2828C0.883222 20.273 0.881992 20.2636 0.881992 20.2537Z" fill="#BAA436"/>
                        <path d="M19.2254 0C19.8115 0 20.2863 0.475409 20.2863 1.06153C20.2863 1.64701 19.8115 2.12236 19.2254 2.12236C18.6394 2.12236 18.1646 1.64701 18.1646 1.06153C18.1646 0.475409 18.6394 0 19.2254 0Z" fill="#F2D64C"/>
                        <path d="M19.4596 0.759893C19.7914 0.759893 20.0873 0.912352 20.2818 1.15093C20.2843 1.12137 20.2863 1.09168 20.2863 1.06153C20.2863 0.475409 19.8115 0 19.2254 0C18.6394 0 18.1646 0.475409 18.1646 1.06153C18.1646 1.31557 18.2541 1.54871 18.4033 1.7315C18.449 1.18753 18.904 0.759893 19.4596 0.759893Z" fill="#BAA436"/>
                        <path d="M22.9388 4.77441C23.5249 4.77441 23.9997 5.24976 23.9997 5.83589C23.9997 6.42195 23.5249 6.89678 22.9388 6.89678C22.3528 6.89678 21.8779 6.42195 21.8779 5.83589C21.8779 5.24982 22.3528 4.77441 22.9388 4.77441Z" fill="#F2D64C"/>
                        <path d="M23.134 5.43794C23.4904 5.43794 23.8049 5.6144 23.9972 5.88401C23.998 5.86797 23.9997 5.85211 23.9997 5.83589C23.9997 5.24976 23.5249 4.77441 22.9388 4.77441C22.3528 4.77441 21.8779 5.24976 21.8779 5.83589C21.8779 6.06551 21.9516 6.27746 22.0755 6.45105C22.1009 5.88759 22.5642 5.43794 23.134 5.43794Z" fill="#BAA436"/>
                        <path d="M5.73779 20.739V13.9147L11.431 10.1289H23.2448V22.8614H5.73779V20.739ZM14.1545 17.6149C14.853 16.9164 12.8378 17.958 14.1545 15.2472C13.4654 14.5575 13.4859 15.842 12.5087 16.1296C12.7961 15.1524 14.8442 13.0237 14.1545 12.3334C13.3934 11.5722 16.3409 11.6349 15.6418 12.3334C14.3771 13.5986 15.0358 15.6987 15.15 18.3433C17.7946 18.4575 12.8899 18.8801 14.1545 17.6149ZM11.431 19.0921C11.5106 17.2455 -0.329074 20.4088 11.5703 13.7601C11.0826 13.2724 10.2554 13.3081 9.72198 13.8409C9.24071 14.3228 11.9128 8.88776 17.1171 15.7677C16.4344 15.5663 9.04043 15.6477 8.55858 16.1296C8.02697 16.6618 7.22784 17.1272 7.71554 17.6149C16.7879 15.7149 11.3884 20.0796 11.431 19.0921Z" fill="#6B55D4"/>
                        <path d="M5.92001 21.061V14.2367L11.6133 10.4509H22.9391V10.0801H11.1253L5.43213 13.8658V20.6901V22.8125H5.92001V21.061Z" fill="#491DAB"/>
                        <path d="M1.17506 14.1486L0 12.3816L16.3448 1.51221L18.6949 5.04616L11.1253 10.0801L5.43208 13.8659L2.35011 15.9156L1.17506 14.1486Z" fill="#F2D64C"/>
                        <path d="M1.99145 14.362L0.816392 12.595L16.6935 2.03662L16.3448 1.51221L0 12.3816L1.17506 14.1486L2.35011 15.9156L2.81779 15.6046L1.99145 14.362Z" fill="#BAA436"/>
                        <path d="M8.2721 6.767C7.994 5.82385 7.06191 3.87766 7.20594 3.16226C7.40676 2.16396 8.34528 1.50887 9.29962 1.7009C10.2563 1.89353 10.8681 2.86074 10.6673 3.85892C10.5227 4.57906 8.90676 5.99124 8.2721 6.767Z" fill="#6B55D4"/>
                        <path d="M7.60506 3.71969C7.80588 2.72139 8.74441 2.0663 9.69874 2.25834C10.0226 2.3235 10.3068 2.47772 10.5335 2.69165C10.3043 2.19464 9.86162 1.81408 9.29962 1.7009C8.34528 1.50887 7.40676 2.16396 7.20594 3.16226C7.06191 3.87772 7.994 5.82385 8.2721 6.767C8.31601 6.71337 8.36501 6.65634 8.41747 6.59703C8.04124 5.59938 7.49206 4.28093 7.60506 3.71969Z" fill="#491DAB"/>
                        <path d="M5.36109 4.38923C6.07596 4.53262 7.5098 6.14503 8.27209 6.7668C7.31132 7.05193 5.38451 7.99573 4.66437 7.85059C3.66613 7.64971 3.01039 6.71124 3.20302 5.75451C3.39505 4.80024 4.36226 4.18841 5.36109 4.38923Z" fill="#6B55D4"/>
                        <path d="M3.20324 6.41296C3.39527 5.45863 4.36249 4.8468 5.36131 5.04762C5.93221 5.1622 6.96149 6.21331 7.74123 6.94891C7.93725 6.87601 8.11746 6.81278 8.27232 6.76682C7.51002 6.14504 6.07618 4.53263 5.36131 4.38925C4.36249 4.18837 3.39527 4.80026 3.20324 5.75453C3.15786 5.98 3.16009 6.20435 3.2023 6.41835C3.20265 6.41647 3.20289 6.41471 3.20324 6.41296Z" fill="#491DAB"/>
                        <path d="M1.69439 14.4415C1.59966 14.4415 1.50674 14.3956 1.45036 14.3109C1.36084 14.1762 1.39744 13.9945 1.53204 13.905L11.6924 7.14857C11.827 7.05916 12.0088 7.09558 12.0984 7.2303C12.1878 7.3649 12.1513 7.54657 12.0166 7.63615L1.85622 14.3925C1.80639 14.4256 1.75007 14.4415 1.69439 14.4415Z" fill="#BAA436"/>
                        <path d="M18.9877 20.9829H5.72487C5.56322 20.9829 5.43213 20.8519 5.43213 20.6902C5.43213 20.5285 5.56322 20.3975 5.72487 20.3975H18.9877C19.1494 20.3975 19.2805 20.5285 19.2805 20.6902C19.2805 20.8519 19.1494 20.9829 18.9877 20.9829Z" fill="#491DAB"/>
                      </svg>
                    </div>
                    <div :title="`${t('giftGuide')} - ${t('pending')}`" v-else>
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="23" viewBox="0 0 20 23" fill="none">
                        <rect x="1.5625" y="10" width="17" height="13" fill="#6B55D4"/>
                        <path d="M15.1181 20.9829H1.85524C1.69359 20.9829 1.5625 20.8519 1.5625 20.6902C1.5625 20.5285 1.69359 20.3975 1.85524 20.3975H15.1181C15.2798 20.3975 15.4108 20.5285 15.4108 20.6902C15.4108 20.8519 15.2797 20.9829 15.1181 20.9829Z" fill="#491DAB"/>
                        <rect x="1.5625" y="10" width="0.6" height="13" fill="#491DAB"/>
                        <rect x="1.5625" y="10.5" width="0.5" height="16.7" transform="rotate(-90 1.5625 10.5)" fill="#491DAB"/>
                        <rect y="5" width="20" height="5" fill="#F2D64C"/>
                        <rect y="5" width="20" height="1" fill="#BAA436"/>
                        <rect y="5" width="1" height="5" fill="#BAA436"/>
                        <path d="M0 7.3C0 7.13431 0.134315 7 0.3 7H12.7C12.8657 7 13 7.13431 13 7.3V7.3C13 7.46569 12.8657 7.6 12.7 7.6H0.3C0.134315 7.6 0 7.46569 0 7.3V7.3Z" fill="#BAA436"/>
                        <path d="M9.9686 4.9569C10.1993 4.00106 10.3652 1.84957 10.8477 1.30203C11.5207 0.537885 12.661 0.43982 13.3915 1.08329C14.1237 1.72845 14.1699 2.87199 13.4969 3.63603C13.0116 4.18738 10.9061 4.6024 9.9686 4.9569Z" fill="#6B55D4"/>
                        <path d="M10.9146 1.98434C11.5876 1.2202 12.728 1.12213 13.4584 1.76561C13.7063 1.98398 13.8753 2.2596 13.9647 2.55823C14.0147 2.01322 13.8216 1.46231 13.3915 1.08329C12.661 0.43982 11.5207 0.537885 10.8477 1.30203C10.3652 1.84962 10.1993 4.00106 9.9686 4.9569C10.0334 4.93241 10.1044 4.90753 10.1795 4.88239C10.3525 3.83028 10.5361 2.41389 10.9146 1.98434Z" fill="#491DAB"/>
                        <path d="M8.63628 1.44235C9.18368 1.92396 9.61922 4.03727 9.96849 4.95689C8.99388 4.72343 6.85331 4.57738 6.30222 4.09161C5.53816 3.41853 5.43951 2.27792 6.08469 1.54568C6.72813 0.815274 7.87168 0.769023 8.63628 1.44235Z" fill="#6B55D4"/>
                        <path d="M5.75572 2.11627C6.3992 1.38581 7.54274 1.33956 8.30734 2.01289C8.74447 2.39757 9.11029 3.82249 9.41776 4.84941C9.62397 4.88429 9.81165 4.91963 9.96874 4.95726C9.61946 4.03764 9.18393 1.92433 8.63653 1.44272C7.87195 0.769342 6.72838 0.815644 6.08494 1.54605C5.93291 1.71862 5.82266 1.91403 5.75222 2.12046C5.75346 2.11902 5.75454 2.11761 5.75572 2.11627Z" fill="#491DAB"/>
                      </svg>
                    </div>
                  </div>

                  <a :href="`${actionShow}/${order.orderId}`"  title="View" class="btn btn-primary float-end" v-if="order?.giftCardBelongsToCurrentCustomer ?? true">{{ t('open') }}</a>   
                  <a :href="order.OrderPaymentLink" target="_blank"  title="View" class="btn btn-success float-end " v-if="order._orderStatus == 2">{{ t('pay') }}</a>             
                </div>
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
            columnName: t('purchasedAt'),
            columnLabel: "orderCreatedAt",
            sortEnabled: true,
            columnWidth: 100,
          },
          {
            columnName: t('guide'),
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
            columnName: t("price"),
            columnLabel: "orderPrice",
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
          sid,
          t
        }    
      }    
  });
  
  </script>