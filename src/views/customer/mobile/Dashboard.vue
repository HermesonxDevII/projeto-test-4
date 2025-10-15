<template>
  <div class="d-flex flex-column h-100vh">
    <div class="bloco-topo-home">
      <div class="container">
        <AppAlert/>
        <div class="topo">
          <img src="@/assets/mobile/images/logo.png" alt="Logo da Doubly" class="logo-img">
          <div class="d-flex align-items-center gap-3">
            <LanguageSwitcher :authVersion="true" />
            <a href="/customer/settings">
              <img src="@/assets/mobile/images/config.svg" alt="Configurações" class="settings-icon">
            </a>
          </div>
        </div>

        <a :href="SITE_URL" class="voltar" js-back>
          <svg width="8" height="12" viewBox="0 0 8 12" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M6.5 1L1.5 6L6.5 11" stroke="white" stroke-width="1.67" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          {{ t('backToSite') }}
        </a>

        <h1>{{ t('welcome') }}</h1>

        <div class="cards">

          <MobileWidgetStatistic
            :description="t('usedVouchers')"
            :countStatistic="`${parseInt(dashboardInfo?.usedVouchers)}`"
          />

          <MobileWidgetStatistic
            :description="t('vouchersAvailable')"
            :countStatistic="`${parseInt(dashboardInfo?.availableVouchers)}`"
          />

        </div>

      </div>
    </div>

    <div class="container list-box">

      <!--begin::Alert-->
      <div class="alert alert-primary" v-if="isGiftCardRedeemed">
        <!--begin::Icon-->
        <svg width="24" height="24" viewBox="0 0 24 23" fill="none" xmlns="http://www.w3.org/2000/svg">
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
        <!--end::Icon-->

        <!--begin::Wrapper-->
        <div class="d-flex flex-column flex-1">
            <!--begin::Title-->
            <h4 class="mb-1 text-primary">{{ t('redeemGiftCardSuccessModalTitle') }} 🎁</h4>
            <!--end::Title-->

            <!--begin::Content-->
            <span>{{ t('redeemGiftCardSuccessModalText') }}</span>
            <!--end::Content-->
        </div>
        <!--end::Wrapper-->
      </div>
      <!--end::Alert-->

      <div class="titulo-home">
        <h3>{{ t('myGuides') }}</h3>
        <a href="/customer/orders">
          {{ t('seeAllGuides') }}
          <svg width="8" height="12" viewBox="0 0 8 12" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1.5 11L6.5 6L1.5 1" stroke="#6D55D9" stroke-width="1.67" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </a>
      </div>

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

      <BottomNavbar/>
    </div>
	</div>
</template>

<script lang="ts">
import { defineComponent, onBeforeMount, ref } from "vue";
import BottomNavbar from "@/layouts/mobile-layout/bottom-navbar/BottomNavbar.vue";
import MyGuideCard from "@/components/customer/mobile/MyGuideCard.vue";
import MobileWidgetStatistic from "@/components/customer/mobile/MobileWidgetStatistic.vue";
import LanguageSwitcher from "@/components/language-switcher/LanguageSwitcher.vue";
import { useOrderStore, type Order } from "@/stores/customer/order";
import { useRoute } from "vue-router";
import { useDashboardStore } from "@/stores/customer/dashboard";
import { useI18n } from "vue-i18n";
import AppAlert from "@/components/customer/mobile/AppAlert.vue";

export default defineComponent({
  name: "mobile-customer-dashboard",
  components: {
    BottomNavbar,
    MyGuideCard,
    MobileWidgetStatistic,
    LanguageSwitcher,
    AppAlert
  },
  setup() {
    const { t } = useI18n();
    const SITE_URL = import.meta.env.VITE_APP_SITE_URL;
    const route = useRoute();  
    const actionShow = ref(route.meta.actionShow);
    const isGiftCardRedeemed = route.query.gift_card_redeemed || false;

    const orderStore = useOrderStore();
    const myGuideList = ref<Array<Order>>([]);
    const dashboardStore = useDashboardStore();  
    const dashboardInfo = ref();

    onBeforeMount(async () => {
      try {
        const {dashboard} = await dashboardStore.dashboardData(-1);
        dashboardInfo.value = dashboard;

        const {data} = await orderStore.getMyOrderGuides();
        myGuideList.value = data;
      } finally {}
    });

    return {
      actionShow,
      myGuideList,
      dashboardInfo,
      isGiftCardRedeemed,
      SITE_URL,
      t
    };
  },
});
</script>

<style scoped>
.bloco-topo-home {
  padding-top: 28px;
  height: max-content;
  padding-bottom: 22px;
}
.bloco-topo-home .topo {
  padding-top: 28px;
}
.d-flex {
  display: flex;
}
.gap-3 {
    gap: 1rem;
}
.align-items-center {
    align-items: center;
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

.logo-img {
  width: 117px;
  height: 32px;
}
.settings-icon {
  width: 24px;
  height: 24px;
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
</style>
