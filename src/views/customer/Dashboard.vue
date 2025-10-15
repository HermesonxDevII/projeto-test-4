<template>  
  <div class="d-flex  justify-content-end mb-7">
    <div>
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
    <div class="col-md-6 col-lg-6 col-xl-6 col-xxl-4 mb-md-5 mb-xl-10">
      <WidgetStatistic
        className="h-md-10 mb-5 mb-xl-10"
        description="Guias comprados"
        iconName="basket-ok"
        bgColor="#540FB8"
        :countStatstic="`${parseInt(dashboardInfo.totalOrders)}`"
        colorIcon="white"
      />
    </div>
    <!--end::Col-->

    <!--begin::Col-->
    <div class="col-md-6 col-lg-6 col-xl-6 col-xxl-4 mb-md-5 mb-xl-10">
      <WidgetStatistic
        className="h-md-10 mb-5 mb-xl-10"
        description="Cupons utilizados"
        iconName="price-tag"
        bgColor="#540FB8"
        :countStatstic="`${parseInt(dashboardInfo.usedVouchers)}`"
        colorIcon="white"
      />
    </div>
    <!--end::Col-->

    <!--begin::Col-->
    <div class="col-md-6 col-lg-6 col-xl-6 col-xxl-4 mb-md-5 mb-xl-10">
      <WidgetStatistic
        className="h-md-10 mb-5 mb-xl-10"
        description="Cupons disponíveis"
        bgColor="#540FB8"
        iconName="time"
        :countStatstic="`${parseInt(dashboardInfo.availableVouchers)}`"
        colorIcon="white"
      />
    </div>
    <!--end::Col-->
  </div>
  <!--end::Row-->

</template>

<script lang="ts">
import { defineComponent, ref, onBeforeMount } from "vue";
import WidgetStatistic from "@/components/admin/dashboard/WidgetStatistic.vue";
import Skeleton from "@/components/skeleton/SkeletonForm.vue";
import { useDashboardStore } from "@/stores/customer/dashboard";
import Multiselect from "@vueform/multiselect";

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
    const dashboardInfo = ref();

    /* Init Multiselect Validity */  
    const listInterval = ref([
      {
        label:"1 mês",
        value:1
      },
      {
        label:"3 meses",
        value:3
      },
      {
        label:"6 meses",
        value:6
      },
      {
        label:"9 meses",
        value:9
      },
      {
        label:"1 ano",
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
      settMultiselectInterval
    };
  },
});
</script>
