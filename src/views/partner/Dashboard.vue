<template>  
  <!--begin::Alert-->
  <div class="alert alert-warning d-flex align-items-center p-5" v-if="!skeletonLoading && !accountOnboarded">
    <!--begin::Icon-->
    <i class="ki-duotone ki-shield-tick fs-2hx text-warning me-4"><span class="path1"></span><span class="path2"></span></i>
    <!--end::Icon-->

    <!--begin::Wrapper-->
    <div class="d-flex flex-column">
      <!--begin::Title-->
      <h4 class="mb-1 text-warning">{{ t('onboardingAlertTitle') }}</h4>
      <!--end::Title-->

      <!--begin::Content-->
      <span>{{ t('onboardingAlertText') }}</span>
      <!--end::Content-->
    </div>
    <!--end::Wrapper-->

    <a href="#" class="btn btn-warning ms-auto" @click.prevent="createAccountLink">{{ t('onboardingAlertBtn') }}</a>
  </div>
  <!--end::Alert-->

  <div class="d-flex  justify-content-end mb-7">
    <div class="w-sm-auto w-50">
      <Multiselect 
      class="toolbar_multiselect w-100 w-lg-250px bg-white rounded border-0 p-0 form-control-sm form-control-solid fs-6 fs-5" 
      v-model="optionFilter.value" 
      v-bind="optionFilter" 
      @input="settMultiselectInterval" >
      </Multiselect> 
    </div>
  </div>

  <Skeleton :loading="skeletonLoading" :count="1"></Skeleton>

  <!--begin::Row-->
  <div class="row g-5 g-xl-10 mb-5 mb-xl-10" v-if="!skeletonLoading">
    <!--begin::Col-->
    <div class="col-md-6 col-lg-6 col-xl-6 col-xxl-3">
      <WidgetStatistic
        className="h-md-10 h-100"
        :description="t('activeGuides')"
        iconName="basket-ok"
        bgColor="#540FB8"
        :countStatstic="`${parseInt(dashboardInfo.activeGuides)}`"
        colorIcon="white"
        linkable="/partner/guides"
      />
    </div>
    <!--end::Col-->

    <!--begin::Col-->
    <div class="col-md-6 col-lg-6 col-xl-6 col-xxl-3">
      <WidgetStatistic
        className="h-md-10 h-100"
        :description="t('sales')"
        iconName="price-tag"
        bgColor="#540FB8"
        :countStatstic="`${parseInt(dashboardInfo.sales)}`"
        colorIcon="white"
        linkable="/partner/orders"
      />
    </div>
    <!--end::Col-->

    <!--begin::Col-->
    <div class="col-md-6 col-lg-6 col-xl-6 col-xxl-3">
      <WidgetStatistic
        className="h-md-10 h-100"
        :description="`${t('incomes')} (BRL)`"
        bgColor="#540FB8"
        iconName="dollar"
        :countStatstic="`R$ ${dashboardInfo.incomesBrl}`"
        colorIcon="white"
      />
    </div>
    <!--end::Col-->

    <!--begin::Col-->
    <div class="col-md-6 col-lg-6 col-xl-6 col-xxl-3" v-if="dashboardInfo.incomesUsd !== null">
      <WidgetStatistic
        className="h-md-10 h-100"
        :description="`${t('incomes')} (USD)`"
        bgColor="#540FB8"
        iconName="dollar"
        :countStatstic="`US$ ${dashboardInfo.incomesUsd}`"
        colorIcon="white"
      />
    </div>
    <!--end::Col-->

    <!--begin::Col-->
    <div class="col-md-6 col-lg-6 col-xl-6 col-xxl-3" v-if="dashboardInfo.incomesEur !== null">
      <WidgetStatistic
        className="h-md-10 h-100"
        :description="`${t('incomes')} (EUR)`"
        bgColor="#540FB8"
        iconName="dollar"
        :countStatstic="`€ ${dashboardInfo.incomesEur}`"
        colorIcon="white"
      />
    </div>
    <!--end::Col-->

    <!--begin::Col-->
    <div class="col-md-6 col-lg-6 col-xl-6 col-xxl-3">
      <WidgetStatistic
        className="h-md-10 h-100"
        :description="t('customer', 2)"
        bgColor="#540FB8"
        iconName="people"
        :countStatstic="`${parseInt(dashboardInfo.customers)}`"
        colorIcon="white"
        linkable="/partner/customers"
      />
    </div>
    <!--end::Col-->
  </div>
  <!--end::Row-->

</template>

<script lang="ts">
import { defineComponent, ref, onBeforeMount, computed, watch } from "vue";
import WidgetStatistic from "@/components/admin/dashboard/WidgetStatistic.vue";
import Skeleton from "@/components/skeleton/SkeletonForm.vue";
import { useDashboardStore } from "@/stores/partner/dashboard";
import { useStripeStore } from "@/stores/partner/stripe";
import Multiselect from "@vueform/multiselect";
import { useI18n } from "vue-i18n";
import { useAuthUserStore } from "@/stores/authUser";

export default defineComponent({
  name: "customer-dashboard",
  components: {
    WidgetStatistic,
    Skeleton,
    Multiselect
  },
  setup() {
    const skeletonLoading = ref(true);
    const dashboardStore = useDashboardStore();  
    const stripeStore = useStripeStore();
    const authStore = useAuthUserStore();
    const dashboardInfo = ref();
    const { t, locale } = useI18n();
    const accountOnboarded = ref(false);

    /* Init Multiselect Validity */  
    const listInterval = computed(() => [
      {
        label: `1 ${t('month')}`,
        value:1
      },
      {
        label: `3 ${t('month', 2)}`,
        value:3
      },
      {
        label: `6 ${t('month', 2)}`,
        value:6
      },
      {
        label: `9 ${t('month', 2)}`,
        value:9
      },
      {
        label: `1 ${t('year')}`,
        value:12
      }
    ]);

    const optionFilter = ref({
      mode: "single",
      value: [1],
      options: [{}],
      searchable: false,
      createTag: false
    });     

    optionFilter.value.options = listInterval.value;

    watch(locale, () => {
      optionFilter.value.options = listInterval.value;
    });

    const settMultiselectInterval = async(i) => {   
      skeletonLoading.value=true;
      if(i==null)
        i=1;
      const filtered = await dashboardStore.dashboardData(i);
      optionFilter.value.value = [i]
      dashboardInfo.value = filtered.dashboard;      
      skeletonLoading.value=false;      
    }

    onBeforeMount(async () => {     
      try {
        /* Begin Load Category */
        const {dashboard} = await dashboardStore.dashboardData();
        dashboardInfo.value = dashboard;
        /* End Load Category */       

        /* Begin check account onboarding */
        const { user } = await authStore.me();
        
        if (user.partnerInfo[0]?.partnerStripeAccountOnboarded) {
          accountOnboarded.value = true;
        }
        /* End check account onboarding */       
        
        skeletonLoading.value=false;    
      }finally{}
    });
    
    const createAccountLink = async () => {
      const { url } = await stripeStore.getAccountOnboardingLink();

      window.location = url;
    }

    return {
      accountOnboarded,
      skeletonLoading,
      createAccountLink,
      dashboardInfo,
      optionFilter,
      settMultiselectInterval,
      t
    };
  },
});
</script>
