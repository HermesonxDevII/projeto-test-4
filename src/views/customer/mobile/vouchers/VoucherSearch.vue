<template>
  <div id="busca">
    <AppAlert/>
    <div class="tag-box">
      <svg width="37" height="37" viewBox="0 0 37 37" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M32.9469 20.8714L20.8882 32.93C20.5759 33.2427 20.2049 33.4908 19.7965 33.6601C19.3882 33.8294 18.9505 33.9165 18.5085 33.9165C18.0664 33.9165 17.6287 33.8294 17.2204 33.6601C16.8121 33.4908 16.4411 33.2427 16.1287 32.93L1.68188 18.5V1.68182H18.5001L32.9469 16.1286C33.5734 16.7589 33.925 17.6114 33.925 18.5C33.925 19.3886 33.5734 20.2411 32.9469 20.8714Z" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M10.0908 10.0909H10.1082" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </div>
    <h1>{{ t('searchVoucherMobileTitle') }}</h1>

    <div class="container list-box">
      <form>
        <div class="input">
          <input type="text" :placeholder="t('searchVouchers')" v-model="searchFilter">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8.16667 14.8333C11.8486 14.8333 14.8333 11.8486 14.8333 8.16667C14.8333 4.48477 11.8486 1.5 8.16667 1.5C4.48477 1.5 1.5 4.48477 1.5 8.16667C1.5 11.8486 4.48477 14.8333 8.16667 14.8333Z" stroke="#540F87" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M16.5 16.5L12.875 12.875" stroke="#540F87" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>

        <div class="ou">{{ t('or') }}</div>

        <a href="" class="filtrar" @click.prevent="$emit('openModal', 'filtro')">
          <svg width="15" height="16" viewBox="0 0 15 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g clip-path="url(#clip0_1454_25896)">
              <path d="M2.5 13.625V9.24997" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M2.5 6.75V2.375" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M7.5 13.625V8" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M7.5 5.5V2.375" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M12.5 13.625V10.5" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M12.5 8V2.375" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M0.625 9.24997H4.375" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M5.625 5.49997H9.375" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M10.625 10.5H14.375" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </g>
            <defs>
              <clipPath id="clip0_1454_25896">
                <rect width="15" height="15" fill="white" transform="translate(0 0.5)"/>
              </clipPath>
            </defs>
          </svg>
          {{ t('filterOptions') }}
        </a>

        <button type="button" class="btn" @click="search">{{ t('search') }}</button>

      </form>

      <BottomNavbar/>
    </div>
  </div>

    
  <Filter
    @filters-handler="(data) => changeFilters(data)"
    @close-modal="$emit('closeModal')"
  />
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";
import BottomNavbar from "@/layouts/mobile-layout/bottom-navbar/BottomNavbar.vue";
import Filter from "@/components/modals/customer/mobile/Filter.vue";
import { useRouter } from "vue-router";
import { useI18n } from "vue-i18n";
import AppAlert from "@/components/customer/mobile/AppAlert.vue";

export default defineComponent({
  name: "mobile-customer-voucher-search",
  components: {
    BottomNavbar,
    Filter,
    AppAlert
  },
  emits: ['openModal', 'closeModal'],
  setup() {
    const { t } = useI18n();
    const router = useRouter();
    const searchFilter = ref('');
    const filters = ref({
      search: '',
      weekDays: [],
      periods: [],
      status: []
    });
    
    const search = () => {
      router.push({ 
        name: 'vouchers_result', 
        query: { 
          search: searchFilter.value,
          'weekDays[]': filters.value.weekDays,
          'periods[]': filters.value.periods,
          'status[]': filters.value.status
        } 
      });
    }

    const changeFilters = (filtersData) => {
      filters.value.weekDays = filtersData.weekDays;
      filters.value.periods = filtersData.periods;
      filters.value.status = filtersData.status;
    }

    return {
      search,
      searchFilter,
      changeFilters,
      t
    }
  }
});
</script>

<style scoped>
.app-alert {
  top: 20px;
  width: calc(100% - 40px);
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
}
.list-box {
  padding-bottom: 84px;
  flex-grow: 1;  
  width: 100%;
}
</style>