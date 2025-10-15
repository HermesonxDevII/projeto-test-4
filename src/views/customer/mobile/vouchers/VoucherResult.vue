<template>
  <main id="busca-resultado">
    <div class="topo">
      <div class="container">
        <AppAlert/>

        <h1>{{ t('searchVoucherMobileTitle') }}</h1>

        <form action="">

          <div class="input">
            <input type="text" :placeholder="t('searchVouchers')" v-model="searchFilter" @keyup="filterVouchers">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M8.16667 14.8333C11.8486 14.8333 14.8333 11.8486 14.8333 8.16667C14.8333 4.48477 11.8486 1.5 8.16667 1.5C4.48477 1.5 1.5 4.48477 1.5 8.16667C1.5 11.8486 4.48477 14.8333 8.16667 14.8333Z" stroke="#540F87" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M16.5 16.5L12.875 12.875" stroke="#540F87" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>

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
        </form>

      </div>
    </div>

    <div class="container list-box">
      <div class="content">

        <!-- cupons	 -->
        <div class="item-cupom" v-for="(voucher, index) in vouchers" :key="index">
          <div class="d-flex gap-3 mb-3">
            <img :src="getImageCover(voucher)" alt="Imagem do cupom" class="img-cupom">
            <div class="w-100 flex-1">
              <div class="topo-item">
              <h3 class="titulo-cupom">{{ voucher.voucherCompany?.business_name || '' }}</h3>
              <div class="tag finalizado" v-if="!voucher.voucherIsAvailable">{{ t('usedSingular') }}</div>
              <div class="tag ativo" v-else>{{ t('available') }}</div>
            </div>
            <p class="descricao-cupom">{{ voucher.voucherDescription }}</p>
            </div>
          </div>
          <a :href="`/customer/orders/${voucher.orderId}/vouchers/show/${voucher.voucherId}`">
            {{ t('seeVoucherDetails') }}
          </a>
        </div>
        <!-- cupons	 -->

        <!-- cupons	 -->
        <!-- <div class="item-cupom" v-for="(voucher, index) in vouchers" :key="index">
          <div class="guide-title-content">
            <strong>{{ voucher.guideTitle }}</strong>          
            <div class="tag finalizado" v-if="!voucher.voucherIsAvailable">Utilizado</div>
            <div class="tag ativo" v-else>Disponível</div>
          </div>
          <div class="topo-item">
            <h3>{{ voucher.voucherCompany?.business_name }}</h3>
          </div>
          <h4>{{ t('disponibility') }}</h4>
          <div class="dias">
            <div 
              v-for="(wd, index) in weekdays" 
              :key="index"
              :class="[
                { 'active': voucher.voucherPeriods.some(voucherPeriod => voucherPeriod.days_week.includes(wd.value)) },
                'dia'
              ]" 
            >
            {{ wd.initial }}            
            </div>
          </div>
          <a href="" @click.prevent="() => showVoucherModal(voucher.voucherId, voucher.orderId)" js-open-modal="restaurante-selecionado">
            {{ t('seeVoucherDetails') }}
          </a>
        </div> -->
        <!-- cupons	 -->
      </div>

      <BottomNavbar/>
    </div>
  </main>

  <Filter 
    :filtersValue="filters"
    @filters-handler="(data) => changeFilters(data)"
    @close-modal="$emit('closeModal')"
  />
  <VoucherInfo
    :voucher="voucherData"
    :prepareModal="prepareModal"
    :isAvailable="voucherIsAvailable"
    @close-modal="$emit('closeModal')" 
    @open-code-guide-modal="$emit('openModal', 'codigo-do-guia')"
  />
  <GuideCode
    :orderValidationCode="orderValidationCode"
    @close-modal="$emit('closeModal')"
    @open-voucher-validated-modal="$emit('openModal', 'cupom-validado')"
  />
</template>

<script lang="ts">
import { computed, defineComponent, onBeforeMount, onMounted, ref } from "vue";
import { useVoucherStore, type SearchVoucher } from "@/stores/customer/voucher";
import { weekDays } from "@/core/data/weekdays";
import BottomNavbar from "@/layouts/mobile-layout/bottom-navbar/BottomNavbar.vue";
import Filter from "@/components/modals/customer/mobile/Filter.vue";
import VoucherInfo from "@/components/modals/customer/mobile/VoucherInfo.vue";
import GuideCode from "@/components/modals/customer/mobile/GuideCode.vue";
import { useRoute } from "vue-router";
import { useI18n } from "vue-i18n";
import AppAlert from "@/components/customer/mobile/AppAlert.vue";

interface Filter {
  weekDays:string[];
  periods:string[];
  status:string[];
}

export default defineComponent({
  name: "mobile-customer-voucher-results",
  components: {
    BottomNavbar,
    Filter,
    VoucherInfo,
    GuideCode,
    AppAlert
  },
  emits: ['openModal', 'closeModal'],
  setup(props, { emit }) {
    const { t } = useI18n();
    const voucherStore = useVoucherStore();
    const route = useRoute();
    const queryParams = route.query;
    const prepareModal = ref();
    const voucherData = ref();
    const voucherIsAvailable = ref(false);
    const orderValidationCode = ref('');
    const vouchers = ref<Array<SearchVoucher>>([]);
    const searchFilter = ref('');
    const filters = ref<Filter>({
      weekDays: [],
      periods: [],
      status: []
    });

    const weekdays = computed(() => weekDays.map(wd => {
      return Object.assign({}, wd, { initial: t(wd.initial) });
    }));

    const page = ref(1);
    const isTheLastPage = ref(false);
    const isPageLoading = ref(false);

    onBeforeMount(async () => {        
      try {
        /* Begin Load Customer Vouchers */
        searchFilter.value = String(queryParams.search) || '';
        filters.value.weekDays = <string[]>queryParams['weekDays[]'];
        filters.value.periods = <string[]>queryParams['periods[]'];
        filters.value.status = <string[]>queryParams['status[]'];

        const { data, meta } = await voucherStore.searchVouchers(queryParams);
        vouchers.value = data;

        isTheLastPage.value = meta.current_page === meta.last_page;
        page.value++;
        /* End Load Customer Vouchers */     
      }finally{}
    });

    onMounted(() => {
      const listEl = document.querySelector('body');

      if (listEl) {
        document.addEventListener('scroll', async (e) => {
          if (isPageLoading.value) {
            return;
          }

          isPageLoading.value = true;

          if(listEl.scrollTop + listEl.clientHeight >= listEl.scrollHeight) {
            await getVouchers();
          }
          
          isPageLoading.value = false;

        });      
      }
    });

    const changeFilters = (filtersData) => {
      filters.value.weekDays = filtersData.weekDays;
      filters.value.periods = filtersData.periods;
      filters.value.status = filtersData.status;

      filterVouchers();
    }

    const filterVouchers = async () => {
      const { data } = await voucherStore.searchVouchers({
        search: searchFilter.value,
        weekDays: filters.value.weekDays,
        periods: filters.value.periods,
        status: filters.value.status,
      });

      vouchers.value = data;
    }

    const getVouchers = async () => {
      if (isTheLastPage.value && isPageLoading.value) { return; }

      const { data, meta } = await voucherStore.searchVouchers({
        search: searchFilter.value,
        weekDays: filters.value.weekDays,
        periods: filters.value.periods,
        status: filters.value.status,
        page: page.value
      });

      vouchers.value.push(...data);

      isTheLastPage.value = meta.current_page === meta.last_page;
      page.value++;
    }

    const showVoucherModal = async (voucherId, orderId) => {
      emit('openModal', 'restaurante-selecionado');

      prepareModal.value = true;

      voucherData.value = vouchers.value.find(voucher => {
        return voucher.voucherId === voucherId
          && voucher.orderId === orderId
      });

      voucherIsAvailable.value = voucherData.value.voucherIsAvailable;
      orderValidationCode.value = voucherData.value.orderValidationCode;

      prepareModal.value = false;
    }

    const getImageCover = (voucher) => {
      const coverImg = voucher?.voucherImages.find(img => img.image_type === 'cover');

      if (coverImg) {
        return import.meta.env.VITE_APP_API_URL + coverImg.image_path;
      }

      return import.meta.env.VITE_APP_API_URL + voucher.voucherCompany.image;
    }

    return {
      searchFilter,
      filters,
      vouchers,
      weekdays,
      voucherData,
      voucherIsAvailable,
      orderValidationCode,
      // isVoucherAvailable,
      prepareModal,
      changeFilters,
      filterVouchers,
      showVoucherModal,
      t,
      getImageCover
    }
  }
});
</script>

<style scoped>
.d-flex {
  display: flex;
}
.h-100vh {
  height: 100vh;
}
.w-100 {
  width: 100%;
}
.flex-1 {
  flex: 1;
}
.gap-3 {
  gap: 1rem;
}
.mb-3 {
  margin-bottom: 1rem;
}
#busca-resultado .topo, #busca-resultado .topo h1 {
  padding-top: 28px;
}
.list-box {
  background-color: #FFF;
  padding-bottom: 84px;
  flex-grow: 1;  
  width: 100%;
}
.guide-title-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}
.img-cupom {
  width: 77px;
  height: 77px;
  min-width: 77px;
  border-radius: .25rem;
  object-fit: cover;
  object-position: center;
}
.titulo-cupom {
  font-family: 'Poppins', sans-serif;
  font-weight: 600;
  font-size: 12px;
  line-height: 16px;
  letter-spacing: 1px;
}
.descricao-cupom {
  font-family: 'Roboto', sans-serif;
  font-weight: 600;
  font-size: 14px;
  line-height: 20px;
  color: #767F82;
}
.tag {
  padding: 2px 6px;
  border-radius: 4px;
  font-family: 'Roboto', serif;
  font-weight: 600;
  font-size: 10px;
  line-height: 10px;
}
</style>