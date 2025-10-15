<template>
    <div
        class="d-flex align-items-center w-200px w-sm-200px flex-column mt-3"
            >
              <div class="d-flex justify-content-between w-100 mt-auto mb-2">
                <span class="fw-semobold fs-7 text-gray-400"
                  >{{ title }}</span
                >
                <span class="fw-bold fs-8 text-gray-400">{{ label }}</span>
              </div>
              <div class="h-5px mx-3 w-100 bg-light-primary mb-3">
                <div
                  class="bg-light-info rounded h-5px"
                  role="progressbar"
                  :style="{ width: percent + '%' }"
                  :aria-valuenow="currentValue"
                  aria-valuemin="0"
                  aria-valuemax="100"
                ></div>
              </div>
            </div>
</template>  
<script lang="ts">
import { defineComponent} from "vue";
export default defineComponent({
    name: "progress-bar",
    props:{
        title:String,
        percent: Number,
        currentValue: Number,
        label:String
    },
    setup() {},
});
</script>