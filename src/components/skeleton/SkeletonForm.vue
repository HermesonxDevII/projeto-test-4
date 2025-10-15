<template>
  <el-skeleton class="card p-10" :rows="20" animated>
  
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
        <div class="d-flex align-items-center">
            <el-skeleton-item variant="text" style="width: 100px; " />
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
      <div class="d-flex align-items-center">
            <el-skeleton-item variant="text" style="width: 300px; " />
        </div>
        <div class="d-flex align-items-center">
            <el-skeleton-item variant="text" style="width: 300px; " />
        </div>
        <div class="d-flex align-items-center">
            <el-skeleton-item variant="text" style="width: 300px; " />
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
        <div class="d-flex align-items-center">
            <el-skeleton-item variant="text" style="width: 300px; height: 40px;" />
        </div>
        <div class="d-flex align-items-center">
            <el-skeleton-item variant="text" style="width: 300px; height: 40px;" />
        </div>
        <div class="d-flex align-items-center">
            <el-skeleton-item variant="text" style="width: 300px; height: 40px;" />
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
        <div class="d-flex align-items-center">
            <el-skeleton-item variant="text" style="width: 300px; height: 40px;" />
        </div>
        <div class="d-flex align-items-center">
            <el-skeleton-item variant="text" style="width: 300px; height: 40px;" />
        </div>
        <div class="d-flex align-items-center">
            <el-skeleton-item variant="text" style="width: 300px; height: 40px;" />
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