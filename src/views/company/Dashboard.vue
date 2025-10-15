<template>  
  <div class="d-flex justify-content-lg-end justify-content-between align-items-center mb-7">   
    <!-- <div> -->
      <Multiselect 
      class="toolbar_multiselect w-100 w-sm-250px bg-white rounded border-0 p-0 form-control-sm form-control-solid fs-6 fs-5 me-0" 
      v-model="optionFilter.value" 
      v-bind="optionFilter" 
      @input="settMultiselectInterval" >
      </Multiselect> 
    <!-- </div> -->
    <div>
      <a      
      class="btn btn-sm fw-bold btn-success min-w-125px p-3 ps-5 pe-5 ms-4"
      data-bs-toggle="modal" data-bs-target="#validateVoucherModal"
      >{{ t('validateVoucher') }}</a>
    </div>
  </div>

  <Skeleton :loading="skeletonLoading" :count="1"></Skeleton>

  <!--begin::Row-->
  <div class="row g-5 g-xl-10 mb-5 mb-xl-10" v-if="!skeletonLoading">
    <!--begin::Col-->
    <div class="col-md-6 col-lg-6 col-xl-6 col-xxl-4 mb-md-5 mb-xl-10">
      <WidgetStatistic
        className="h-md-10 mb-5 mb-xl-10"
        :description="t('linkedGuides')"
        iconName="book"
        bgColor="#540FB8"
        :countStatstic="`${parseInt(dashboardInfo.linkedGuides)}`"
        colorIcon="white"
        linkable="/company/guides"
      />
    </div>
    <!--end::Col-->    

    <!--begin::Col-->
    <div class="col-md-6 col-lg-6 col-xl-6 col-xxl-4 mb-md-5 mb-xl-10">
      <WidgetStatistic
        className="h-md-10 mb-5 mb-xl-10"
        :description="t('vouchersAvailable')"
        bgColor="#540FB8"
        iconName="time"
        :countStatstic="`${parseInt(dashboardInfo.availableVouchers)}`"
        colorIcon="white"
        linkable="/company/vouchers"
      />
    </div>
    <!--end::Col-->

    <!--begin::Col-->
    <div class="col-md-6 col-lg-6 col-xl-6 col-xxl-4 mb-md-5 mb-xl-10">
      <WidgetStatistic
        className="h-md-10 mb-5 mb-xl-10"
        :description="t('usedVouchers')"
        iconName="price-tag"
        bgColor="#540FB8"
        :countStatstic="`${parseInt(dashboardInfo.usedVouchers)}`"
        colorIcon="white"
        linkable="/company/used-vouchers"
      />
    </div>
    <!--end::Col-->
  </div>
  <!--end::Row-->

  <ModalValidateVoucher />

</template>

<script lang="ts">
import { defineComponent, ref, onBeforeMount, computed, watch } from "vue";
import WidgetStatistic from "@/components/admin/dashboard/WidgetStatistic.vue";
import Skeleton from "@/components/skeleton/SkeletonForm.vue";
import { useDashboardStore } from "@/stores/company/dashboard";
import Multiselect from "@vueform/multiselect";
import ModalValidateVoucher from "@/components/modals/company/ModalValidateVoucher.vue";
import { useI18n } from "vue-i18n";

export default defineComponent({
  name: "customer-dashboard",
  components: {
    WidgetStatistic,
    Skeleton,
    Multiselect,
    ModalValidateVoucher
  },
  setup() {
    const { t, locale } = useI18n();
    const skeletonLoading = ref(true);
    const dashboardStore = useDashboardStore();  
    const dashboardInfo = ref();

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
