<template>
  <el-skeleton class="card p-10" animated>  
    <template #template>
     <div
        class="
          d-flex
          flex-stack
          py-4
          px-md-2
          border-gray-100
          position-relative
        "
      >
      <div class="d-flex align-items-center w-50">
            <el-skeleton-item variant="text" />
        </div>
      </div>
      <div
        class="
          d-flex
          flex-stack
          py-4
          px-md-2
          border-gray-100
          position-relative
        "
      >
      <div class="d-flex align-items-center w-100">
            <el-skeleton-item variant="text" />
        </div>
      </div>
      <div
        class="
          d-flex
          flex-stack
          py-4
          px-md-2
          border-gray-100
          position-relative
        "
      >
      <div class="d-flex align-items-center w-100">
            <el-skeleton-item variant="text" />
        </div>
      </div>
      <div
        class="
          d-flex
          flex-stack
          py-4
          px-md-2
          border-gray-100
          position-relative
        "
      >
      <div class="d-flex align-items-center w-100">
            <el-skeleton-item variant="text" />
        </div>
      </div>
      <div
        class="
          d-flex
          flex-stack
          py-4
          px-md-2
          border-gray-100
          position-relative
        "
      >
      <div class="d-flex align-items-center w-100">
            <el-skeleton-item variant="text" />
        </div>
      </div>

    </template>
  
  </el-skeleton>  

  </template>
  <script lang="ts">
  import { defineComponent} from "vue";
  export default defineComponent({
    name: "skeleton-loading",
  });
  </script>