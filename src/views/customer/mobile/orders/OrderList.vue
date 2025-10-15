<template>
  <div id="pagina" class="d-flex flex-column h-100vh">
    <div class="topo">
      <div class="container">
        <AppAlert/> 
        <div class="grid">
          <a href="/customer/dashboard">
            <svg width="10" height="18" viewBox="0 0 10 18" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 17L1 9L9 1" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </a>
          <h1>{{ t('myGuides') }}</h1>
          <div></div>
        </div>
      </div>
    </div>

    <div class="container list-box">
      
      <div class="meus-guias">

        <div class="ordenar">
          <div class="select">
            <span>{{ t('orderBy') }}:</span>
            <select v-model="orderBy" @change="initOrders">
              <option value="expiration_asc">{{ t('closeToExpiring') }}</option>
              <option value="expiration_desc">{{ t('farFromExpiring') }}</option>
              <option value="active">{{ t('active') }}</option>
              <option value="finished">{{ t('finished') }}</option>
            </select>
          </div>
        </div>
        
        <form action="">
          <input type="text" :placeholder="t('searchPlaceholder')" v-model="search" @keyup="initOrders">
          <button>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path fill-rule="evenodd" clip-rule="evenodd" d="M8.0354 1.85955C6.93906 1.6024 5.79813 1.6024 4.70184 1.85955C3.29166 2.19034 2.19058 3.29142 1.8598 4.7016C1.60264 5.79789 1.60264 6.93882 1.8598 8.03515C2.19058 9.44535 3.29166 10.5464 4.70184 10.8772C5.79813 11.1344 6.93906 11.1344 8.0354 10.8772C9.4456 10.5464 10.5467 9.44535 10.8774 8.03515C11.1346 6.93882 11.1346 5.79789 10.8774 4.7016C10.5467 3.29142 9.4456 2.19034 8.0354 1.85955ZM4.39722 0.561444C5.6938 0.25731 7.0432 0.25731 8.33973 0.561444C10.2429 1.00788 11.729 2.4939 12.1754 4.3971C12.4795 5.69368 12.4795 7.04308 12.1754 8.33961C12.005 9.06594 11.6833 9.73148 11.2447 10.3017L13.4715 12.5286C13.7319 12.7889 13.7319 13.2111 13.4715 13.4714C13.2112 13.7317 12.7891 13.7317 12.5287 13.4714L10.3019 11.2445C9.7316 11.6831 9.06607 12.0049 8.33973 12.1753C7.0432 12.4794 5.6938 12.4794 4.39722 12.1753C2.49403 11.7289 1.008 10.2428 0.561566 8.33961C0.257432 7.04308 0.257432 5.69368 0.561566 4.3971C1.008 2.4939 2.49403 1.00788 4.39722 0.561444Z" fill="white"/>
            </svg>
          </button>
        </form>

      </div>

      <!--begin::Alert-->
      <div class="alert alert-primary" v-if="sid">
        <!--begin::Icon-->
        <i class="ki-duotone ki-shield-tick text-primary"><span class="path1"></span><span class="path2"></span></i>
        <!--end::Icon-->

        <!--begin::Wrapper-->
        <div class="d-flex flex-column flex-1">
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

      <MyGuideCard
        v-for="(myGuide, index) in myGuideList"
        :key="index"
        :link="`${actionShow}/${myGuide.orderId}`"
        :img="myGuide.orderGuideThumb"
        :title="myGuide.orderGuideTitle"
        :date="myGuide.orderExpiresAt"
        :usedVouchers="`${myGuide._usedVouchersThisGuide}`"
        :availableVouchers="`${myGuide._guideTotalVouchers}`"
        :isExpired="myGuide.OrderIsExpired"
        :status="myGuide._orderStatus"
        :isGiftCard="myGuide.isGiftCard"
        :giftCardRedeemed="myGuide.giftCardRedeemed"
      />

    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, onBeforeMount, onMounted, ref } from "vue";
import MyGuideCard from "@/components/customer/mobile/MyGuideCard.vue";
import { useOrderStore, type Order } from "@/stores/customer/order";
import { useRoute } from "vue-router";
import { useI18n } from "vue-i18n";
import AppAlert from "@/components/customer/mobile/AppAlert.vue";

export default defineComponent({
  name: "mobile-order-list",
  components: {
    MyGuideCard,
    AppAlert
  },
  setup() {
    const { t } = useI18n();
    const route = useRoute();  
    const actionShow = ref(route.meta.actionShow);

    const orderStore = useOrderStore();
    const myGuideList = ref<Array<Order>>([]);

    const orderBy = ref('expiration_asc');
    const search = ref('');

    const page = ref(1);
    const isTheLastPage = ref(false);
    const isPageLoading = ref(false);
    
    const sid = ref(route.query.sid as string);   

    onBeforeMount(() => {
      getOrders();
    });

    onMounted(() => {
      const listEl = document.querySelector('.meus-guias');

      if (listEl) {
        document.addEventListener('scroll', async(e) => {
          if (isPageLoading.value) {
            return;
          }

          isPageLoading.value = true;

          if(listEl.scrollTop + listEl.clientHeight >= listEl.scrollHeight) {
            await getOrders();
          }

          isPageLoading.value = false;

        });      
      }
    });

    const getOrders = async () => {
      if (isTheLastPage.value || isPageLoading.value) { return; }
      
      isPageLoading.value = true;

      const { data, meta } = await orderStore.getMyOrderGuides({ 
        orderBy: orderBy.value,
        search: search.value,
        page: page.value
      });

      myGuideList.value.push(...data);

      isTheLastPage.value = meta.current_page === meta.last_page;
      page.value++;
      isPageLoading.value = false;
    }

    const initOrders = async () => {
      page.value = 1;
      isTheLastPage.value = false;
      myGuideList.value = [];

      await getOrders();
    }

    return {
      actionShow,
      myGuideList,
      orderBy,
      search,
      getOrders,
      initOrders,
      sid,
      t
    };
  },
});
</script>

<style scoped>
#pagina {
  background-color: #FFF;
}
#pagina .topo .container,
#pagina .topo .grid {
  padding-top: 28px;
}
.d-flex {
  display: flex;
}
.flex-column {
  flex-direction: column;
}
.h-100vh {
  height: 100vh;
}
.list-box {
  background-color: #FFF;
  padding-bottom: 84px;
  flex-grow: 1;  
  width: 100%;
}
.alert-primary {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: .75rem;
  color: #7059D9;
  border-color: #7059D9;
  background-color: #ebe7ff;
  border: 1px solid #6453CF;
  border-radius: 4px;
  margin-top: 20px;
  margin-bottom: 30px;
  font-size: 14px;
  line-height: 20px;
}
.text-primary {
  font-weight: 600;
  margin-bottom: .25rem;
}
.flex-1 {
  flex: 1;
}
.ki-shield-tick {
  font-size: 1.75rem;
}
</style>