<template>
  <div class="navegacao-fixa">
    <a href="/customer/dashboard" :class="{ active: currentRouteName === 'dashboard_2' }">
      <img src="@/assets/mobile/images/ico-1.svg" alt="Dashboard" loading="lazy" class="bottom-nav-icon">
    </a>
    <a href="/customer/vouchers/search" :class="{ active: currentRouteName === 'vouchers_search' || currentRouteName === 'vouchers_result'  }">
      <img src="@/assets/mobile/images/ico-2.svg" alt="Busca" loading="lazy" class="bottom-nav-icon">
    </a>
    <a href="/customer/guides" :class="{ active: currentRouteName === 'guides_list_customer' }">
      <img src="@/assets/mobile/images/ico-3.svg" alt="Explorar" loading="lazy" class="bottom-nav-icon">
    </a>
  </div>
</template>

<script lang="ts">
import { computed, defineComponent } from 'vue';
import { useRouter } from 'vue-router';

export default defineComponent({
  name: "bottom-navbar",
  setup() {
    const router = useRouter();

    const currentRouteName = computed(() => router.currentRoute.value.name);

    return { currentRouteName };
  },
})
</script>


<style scoped>
.navegacao-fixa {
  width: auto;
}
.bottom-nav-icon {
  width: 24px;
  height: 24px;
}
</style>