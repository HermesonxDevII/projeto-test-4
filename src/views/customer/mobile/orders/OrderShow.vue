<template>
  <div id="guias" class="d-flex flex-column h-100vh">
    <div class="topo">
      <div class="container">
        <AppAlert/>
        <div class="grid">
            <a href="" @click.prevent="$router.go(-1)">
              <svg width="10" height="18" viewBox="0 0 10 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 17L1 9L9 1" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </a>
          <h1>{{ t('guideDetails') }}</h1>
          <div></div>
        </div>

        <h2>{{ orderInfo.guideTitle }}</h2>

        <div class="meta">
          <div class="tag finalizado" v-if="orderInfo.OrderIsExpired">{{ t('finished') }}</div>
          <div class="tag pendente" v-else-if="orderInfo._OrderPaymentStatus == '2'">{{ t('pending') }}</div>
          <div class="tag ativo" v-else-if="orderInfo._OrderPaymentStatus == '1'">{{ t('active') }}</div>
          <span>{{ orderInfo.OrderExpiresAt }} • {{ orderInfo._usedVsTotalVouchers }}</span>	
        </div>

        <div class="progresso">
          <div class="barra">
            <div class="porcentagem" :style="{ width: `${orderInfo._usedPercent}%` }"></div>
          </div>
          <span>{{ orderInfo._usedPercent }}%</span>
        </div>

        <a 
          href="" 
          class="btn" 
          js-open-modal="codigo-do-guia" 
          @click.prevent="$emit('openModal', 'codigo-do-guia')" 
          v-if="orderInfo._OrderPaymentStatus == '1'"
        >
          {{ t('seeMyCode') }}
        </a>

      </div>
    </div>

    <div class="container list-box">
      
      <div class="box-end">
        <a href="" class="btn-filtro" @click.prevent="$emit('openModal', 'filtro')">
          {{ t('filter') }} 
          <svg width="15" height="16" viewBox="0 0 15 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g clip-path="url(#clip0_1454_24257)">
              <path d="M2.5 13.625V9.24997" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M2.5 6.75V2.375" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M7.5 13.625V8" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M7.5 5.5V2.375" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M12.5 13.625V10.5" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M12.5 8V2.375" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M0.625004 9.24997H4.375" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M5.625 5.49997H9.375" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M10.625 10.5H14.375" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </g>
            <defs>
              <clipPath id="clip0_1454_24257">
                <rect width="15" height="15" fill="white" transform="translate(0 0.5)"/>
              </clipPath>
            </defs>
          </svg>
        </a>
      </div>

      <form action="" class="form-busca">
        <input 
          type="text"
          :placeholder="t('searchVouchers')"
          v-model="searchFilter"
          required
        >
        <button @click.prevent="filterVouchers">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M8.0354 1.85955C6.93906 1.6024 5.79813 1.6024 4.70184 1.85955C3.29166 2.19034 2.19058 3.29142 1.8598 4.7016C1.60264 5.79789 1.60264 6.93882 1.8598 8.03515C2.19058 9.44535 3.29166 10.5464 4.70184 10.8772C5.79813 11.1344 6.93906 11.1344 8.0354 10.8772C9.4456 10.5464 10.5467 9.44535 10.8774 8.03515C11.1346 6.93882 11.1346 5.79789 10.8774 4.7016C10.5467 3.29142 9.4456 2.19034 8.0354 1.85955ZM4.39722 0.561444C5.6938 0.25731 7.0432 0.25731 8.33973 0.561444C10.2429 1.00788 11.729 2.4939 12.1754 4.3971C12.4795 5.69368 12.4795 7.04308 12.1754 8.33961C12.005 9.06594 11.6833 9.73148 11.2447 10.3017L13.4715 12.5286C13.7319 12.7889 13.7319 13.2111 13.4715 13.4714C13.2112 13.7317 12.7891 13.7317 12.5287 13.4714L10.3019 11.2445C9.7316 11.6831 9.06607 12.0049 8.33973 12.1753C7.0432 12.4794 5.6938 12.4794 4.39722 12.1753C2.49403 11.7289 1.008 10.2428 0.561566 8.33961C0.257432 7.04308 0.257432 5.69368 0.561566 4.3971C1.008 2.4939 2.49403 1.00788 4.39722 0.561444Z" fill="white"/>
          </svg>
        </button>
      </form>

      <!-- cupons	 -->
      <div class="item-cupom" v-for="(voucher, index) in vouchers" :key="index">
        <div class="d-flex gap-3 mb-3">
          <img :src="getImageCover(voucher)" alt="Imagem do cupom" class="img-cupom">
          <div class="w-100 flex-1">
            <div class="topo-item">
            <h3 class="titulo-cupom">{{ voucher.voucherCompany?.business_name || '' }}</h3>
            <div class="tag finalizado" v-if="!isVoucherAvailable(voucher.voucherId)">{{ t('usedSingular') }}</div>
            <div class="tag ativo" v-else>{{ t('available') }}</div>
          </div>
          <p class="descricao-cupom">{{ voucher.voucherDescription }}</p>
          </div>
        </div>
        <a :href="`/customer/orders/${orderId}/vouchers/show/${voucher.voucherId}`">
          {{ t('seeVoucherDetails') }}
        </a>
      </div>
      <!-- cupons	 -->

    </div>
  </div>

  <!-- modal	 -->
  <Filter
    @filters-handler="(data) => changeFilters(data)"
    @close-modal="$emit('closeModal')"
  />
  <VoucherInfo
    :voucher="voucherData"
    :prepareModal="prepareModal"
    :isAvailable="voucherIsAvailable"
    :hideVoucherCodeButton="!voucherIsAvailable"
    @close-modal="$emit('closeModal')" 
    @open-code-guide-modal="$emit('openModal', 'codigo-do-guia')"
  />
  <GuideCode
    :orderValidationCode="`${orderInfo._OrderPaymentStatus == '1' ? orderInfo.OrderValidationCode : ''}`"
    @close-modal="$emit('closeModal')"
    @open-voucher-validated-modal="$emit('openModal', 'cupom-validado')"
    v-if="orderInfo._OrderPaymentStatus == '1'"
  />
  <VoucherValidated @close-modal="$emit('closeModal')"/>
  <!-- modal	 -->
</template>

<script lang="ts">
  import { defineComponent, ref, onBeforeMount, computed} from "vue";
  import { useOrderStore , type Order} from "@/stores/customer/order";
  import { useVoucherStore, type Voucher} from "@/stores/customer/voucher";
  import { useRoute } from "vue-router";
  import Skeleton from "@/components/skeleton/SkeletonForm.vue";
  import OrderVouchersDatatable from "@/components/customer/OrderVouchersDatatable.vue";
  import CustomerInfoShow from "@/components/customer/CustomerInfoShow.vue";
  import Filter from '@/components/modals/customer/mobile/Filter.vue';
  import VoucherInfo from '@/components/modals/customer/mobile/VoucherInfo.vue';
  import GuideCode from '@/components/modals/customer/mobile/GuideCode.vue';
  import VoucherValidated from '@/components/modals/customer/mobile/VoucherValidated.vue';
  import { weekDays } from "@/core/data/weekdays";
  import { useI18n } from "vue-i18n";
  import AppAlert from "@/components/customer/mobile/AppAlert.vue";

  export default defineComponent({
    name: "customer-show",
    props:{
      voucherCompany:Object,
      actionEdit:String,
      customerId:String
    },
    components:{
      Skeleton,
      OrderVouchersDatatable,
      CustomerInfoShow,
      Filter,
      VoucherInfo,
      GuideCode,
      VoucherValidated,
      AppAlert
    },
    emits: ['openModal', 'closeModal'],
    setup(props, { emit }) {
      const { t } = useI18n();
      const skeletonLoading = ref(true);
      const route = useRoute();
      const orderStore = useOrderStore();
      const orderId = ref(route.params.orderId);
      const orderInfo = ref();
      const voucherData = ref();
      const voucherStore = useVoucherStore();
      const customerAvatar = ref();
      const prepareModal = ref();
      const voucherIsAvailable = ref();
      const searchFilter = ref('');
      const filters = ref({
        weekDays: [],
        periods: [],
        status: []
      });

      /* Begin Actions Buttons */
      const actionEdit = ref(ref(route.meta.actionEditMyProfile));
      const actionVoucherEdit = ref(route.meta.actionVoucherEditRegister);
      /* End Actions Buttons */

      const weekdays = computed(() => weekDays.map(wd => {
        return Object.assign({}, wd, { initial: t(wd.initial) });
      }));

      // const vouchers = ref<Array<Voucher>>([]);
      const vouchers = ref<Voucher[]>([]);

      onBeforeMount(async () => {        
        try {
          /* Begin Load Customer byId */
          const {guideOrder} = await orderStore.getCustomerGuideByOrderId(orderId.value);
          orderInfo.value = guideOrder;

          if(orderInfo.value.customerAvatar)
            customerAvatar.value = import.meta.env.VITE_APP_API_URL+orderInfo.value.customerAvatar;

          vouchers.value = orderInfo.value.vouchers;

          /* End Load Customer byId */     

        }finally{}
      });

      const isVoucherAvailable = (voucherId: string): boolean => {
        return !orderInfo.value.vouchersPurchasedByCustomer.includes(voucherId);
      }

      const showVoucherModal = async (voucherId) => {        
        emit('openModal', 'restaurante-selecionado');
        
        prepareModal.value = true;

        const { voucher } = await voucherStore.getVoucherById(voucherId);
        voucherData.value = voucher;
        voucherIsAvailable.value = isVoucherAvailable(voucherId);

        prepareModal.value = false;
      }

      const changeFilters = (filtersData) => {
        filters.value.weekDays = filtersData.weekDays;
        filters.value.periods = filtersData.periods;
        filters.value.status = filtersData.status;

        filterVouchers();
      }

      const filterVouchers = async () => {
        const { data } = await voucherStore.filterVouchersByOrderId(orderId.value, {
          search: searchFilter.value,
          weekDays: filters.value.weekDays,
          periods: filters.value.periods,
          status: filters.value.status,
        });

        vouchers.value = data;
      }

      const getImageCover = (voucher) => {
        const coverImg = voucher?.voucherImages.find(img => img.image_type === 'cover');

        if (coverImg) {
          return import.meta.env.VITE_APP_API_URL + coverImg.image_path;
        }

        return import.meta.env.VITE_APP_API_URL + voucher.voucherCompany.image;
      }

      return{
        skeletonLoading,
        orderId,
        actionEdit,
        actionVoucherEdit,
        vouchers,
        orderInfo,
        voucherData,
        customerAvatar,
        weekdays,
        showVoucherModal,
        prepareModal,
        voucherIsAvailable,
        isVoucherAvailable,
        searchFilter,
        filterVouchers,
        changeFilters,
        t,
        getImageCover
      }    
    }
  });
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap');

#guias .topo .container,
#guias .topo .grid {
  padding-top: 28px;
}
.d-flex {
  display: flex;
}
.flex-column {
  flex-direction: column;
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
.list-box {
  background-color: #FFF;
  padding-bottom: 84px;
  flex-grow: 1;  
  width: 100%;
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