<template>
  <div class="card">
    <div class="top-card">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M21.3709 13.5382L13.5491 21.36C13.3465 21.5629 13.1059 21.7238 12.841 21.8336C12.5761 21.9434 12.2922 21.9999 12.0055 21.9999C11.7188 21.9999 11.4348 21.9434 11.17 21.8336C10.9051 21.7238 10.6645 21.5629 10.4619 21.36L1.09094 12V1.09091H12L21.3709 10.4618C21.7773 10.8706 22.0054 11.4236 22.0054 12C22.0054 12.5764 21.7773 13.1294 21.3709 13.5382Z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M6.54541 6.54544H6.55723" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <div class="num">{{ countStatistic }}</div>
    </div>
    <h3>{{ description }}</h3>
  </div>
</template>
  
<script lang="ts">
  import { defineComponent } from "vue";
  
  export default defineComponent({
    name: "mobile-widget-statistic",
    components: {},
    props: {
      description: { type: String, required: true },
      countStatistic: { type: String, required: true }
    },
  });
  </script>
  