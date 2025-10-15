<template>
    <a
    :href="linkable"
      class="card card-flush bgi-no-repeat bgi-size-contain bgi-position-x-end"
      :class="className"
      :style="{ backgroundColor: bgColor, backgroundImage: `url('${bgImage}')` }"
    >
      <!--begin::Header-->
      <div class="card-header pt-5">
        <!--begin::Title-->
        <div class="card-title d-flex flex-column">
         
          <!--begin::Amount-->
          <span class="fs-2hx fw-bold text-white me-2 lh-1 ls-n2"> <KTIcon :icon-name="iconName" :icon-class="`text-${colorIcon} fs-2x me-2`" /> {{ countStatstic }}</span>
          <!--end::Amount-->
        </div>
        <!--end::Title-->
      </div>
      <!--end::Header-->
  
      <!--begin::Card body-->
      <div class="card-body d-flex align-items-end pt-0">
        <!--begin::Progress-->
        <div class="d-flex align-items-center flex-column mt-3 w-100">
          <div
            class="d-flex justify-content-between fw-bold fs-3 text-white  w-100 mt-auto mb-2"
          >
            <span>{{description}}</span>
          </div>       
        </div>
        <!--end::Progress-->
      </div>
      <!--end::Card body-->
    </a>
  </template>
  
  <script lang="ts">
  import { defineComponent } from "vue";
  
  export default defineComponent({
    name: "default-dashboard-widget-1",
    components: {},
    props: {
      className: { type: String, required: false },
      bgColor: { type: String, required: false, default: "#080655" },
      bgImage: { type: String, required: false },
      description: { type: String, required: true },
      iconName:{type:String, required:false},
      colorIcon: {type:String, required:false},
      countStatstic: {type:String, required:true},
      linkable: { type: String, required: false, default:"#" },
    },
  });
  </script>
  