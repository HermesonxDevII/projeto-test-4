<template>  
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
    <div class="col-md-6 col-lg-6 col-xl-6 col-xxl-3 mb-md-5 mb-xl-10">
      <WidgetStatistic
        className="h-md-10 mb-5 mb-xl-10"
        :description="t('registeredGuides')"
        iconName="book"
        bgColor="#540FB8"
        :countStatstic="`${parseInt(dashboardInfo.guides)}`"
        colorIcon="white"
        linkable="/admin/guides"
      />
    </div>
    <!--end::Col-->

    <!--begin::Col-->
    <div class="col-md-6 col-lg-6 col-xl-6 col-xxl-3 mb-md-5 mb-xl-10">
      <WidgetStatistic
        className="h-md-10 mb-5 mb-xl-10"
        :description="t('usedVouchers')"
        iconName="price-tag"
        bgColor="#540FB8"
        :countStatstic="`${parseInt(dashboardInfo.vouchers)}`"
        colorIcon="white"
        linkable="/admin/vouchers"
      />
    </div>
    <!--end::Col-->

    <!--begin::Col-->
    <div class="col-md-6 col-lg-6 col-xl-6 col-xxl-3 mb-md-5 mb-xl-10">
      <WidgetStatistic
        className="h-md-10 mb-5 mb-xl-10"
        :description="t('company', 2)"
        bgColor="#540FB8"
        iconName="home-3"
        :countStatstic="`${parseInt(dashboardInfo.companies)}`"
        colorIcon="white"
        linkable="/admin/companies"
      />
    </div>
    <!--end::Col-->
    <!--begin::Col-->
    <div class="col-md-6 col-lg-6 col-xl-6 col-xxl-3 mb-md-5 mb-xl-10">
      <WidgetStatistic
        className="h-md-10 mb-5 mb-xl-10"
        :description="t('customer', 2)"
        bgColor="#540FB8"
        iconName="people"
        :countStatstic="`${parseInt(dashboardInfo.customers)}`"
        colorIcon="white"
        linkable="/admin/customers"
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
import { useDashboardStore } from "@/stores/admin/dashboard";
import Multiselect from "@vueform/multiselect";
import { useI18n } from "vue-i18n";

export default defineComponent({
  name: "main-dashboard",
  components: {
    WidgetStatistic,
    Skeleton,
    Multiselect
  },
  setup() {
    const skeletonLoading = ref(true);
    const dashboardStore = useDashboardStore();  
    const dashboardInfo = ref();
    const { t, locale } = useI18n();

    /* Init Multiselect Validity */  
    const listInterval = computed(() => [
      {
        label: `1 ${t('month')}`,
        value:1
      },
      {
        label: `3 ${t('month', 3)}`,
        value:3
      },
      {
        label: `6 ${t('month', 6)}`,
        value:6
      },
      {
        label: `9 ${t('month', 9)}`,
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

    watch(locale, () => optionFilter.value.options = listInterval.value);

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
        skeletonLoading.value=false;    
      }finally{}
    });   
    return {
      skeletonLoading,
      dashboardInfo,
      optionFilter,
      settMultiselectInterval,
      t
    };
  },
});
</script>
