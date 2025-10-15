<template>
  <div id="guias" class="d-flex flex-column h-100vh">
    <div class="topo position-relative">
      <div class="container">
        <AppAlert/>
        <div class="grid">
            <a href="" @click.prevent="$router.go(-1)">
              <svg width="10" height="18" viewBox="0 0 10 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 17L1 9L9 1" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </a>
          <h1>{{ t('voucherDetails') }}</h1>
          <div></div>
        </div>

        <div :class="['titulo-cupom', { 'no-header': !voucherHeaderImage }]">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M20.59 13.41L13.42 20.58C13.2343 20.766 13.0137 20.9135 12.7709 21.0141C12.5281 21.1148 12.2678 21.1666 12.005 21.1666C11.7422 21.1666 11.4819 21.1148 11.2391 21.0141C10.9963 20.9135 10.7757 20.766 10.59 20.58L2 12V2H12L20.59 10.59C20.9625 10.9647 21.1716 11.4716 21.1716 12C21.1716 12.5284 20.9625 13.0353 20.59 13.41Z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M7 7H7.01" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <div class="el-skeleton is-animated" v-if="skeletonLoading">
            <div class="el-skeleton__item el-skeleton__text" style="width: 100px;"></div>
          </div>
          <h3 v-else>{{ voucherInfo.voucherTitle }}</h3>
        </div>
        <span class="exige-reserva" v-if="voucherInfo?.voucherCompany?.requires_reservation === 1">
          <svg width="23" height="22" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
          </svg>
          {{ $t('requiresReservation') }}
        </span>
        <img :src="voucherHeaderImage" alt="Imagem de capa do cupom" class="imagem-header-cupom" v-if="voucherHeaderImage">
      </div>
    </div>

    <div v-if="skeletonLoading" class="container list-box no-header">
      <Skeleton :loading="skeletonLoading" :count="1"></Skeleton>
    </div>
    <div v-else>
      <div :class="['container list-box', { 'no-header': !voucherHeaderImage }]">
        <div class="d-flex justify-content-between align-items-start mb-3">
          <div class="d-flex gap-3 align-items-center">
            <img :src="voucherCompanyImage" alt="Imagem da empresa" class="imagem-empresa" v-if="voucherInfo.voucherCompany.image">
            <div>
              <span class="local-titulo">{{ t('locale') }}</span>
              <h4 class="nome-empresa">{{ voucherInfo.voucherCompany.business_name }}</h4>
            </div>
          </div>
          <div v-if="orderId">
            <div class="tag finalizado" v-if="!isVoucherAvailable(voucherInfo.voucherId)">{{ t('usedSingular') }}</div>
            <div class="tag ativo" v-else>{{ t('available') }}</div>
          </div>
        </div>

        <p class="descricao-cupom mb-3">{{ voucherInfo.voucherDescription }}</p>
      </div>
      
      <SwiperImagesCarousel :images="carouselImages" v-if="carouselImages.length > 0"/>
      
      <div :class="['container list-box', { 'no-carousel': voucherInfo.voucherImages.length === 0 }]">
        <div class="item-faq mb-3">
          <div class="pergunta">
            {{ t('openingHours') }}
          </div>
          <div class="resposta">
            <ul>
              <li v-for="(period, key) in voucherInfo.formattedPeriods" :key="key">
                <strong>{{ weekDays[period.day] }}</strong> 
                <div class="flex-1">
                  <span v-for="(desc, index) in period.descriptions" :key="index">
                    <span v-if="index > 0"> / </span>
                    {{ desc }}
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div v-if="voucherInfo.formattedCompanyAddresses">
          <p class="titulo-endereco">{{ t('address') }}</p>
          <div v-for="(address, index) in voucherInfo.formattedCompanyAddresses" :key="index" :class="{'mt-3': index > 0}">
            <p class="texto-endereco">{{ address }}</p>
            <a 
              :href="getGoogleMapsUrl(voucherInfo.voucherCompany.adresses[index])" 
              target="_blank" 
              rel="noopener noreferrer" 
              class="link-mapa-endereco"
              v-if="getGoogleMapsUrl(voucherInfo.voucherCompany.adresses[index])"
            >
              {{ t('seeOnMap') }}
            </a>
          </div>
        </div>

        <div class="alert-container" v-if="voucherInfo?.voucherCompany?.requires_reservation === 1">
          <div class="alert-header">
            <svg width="23" height="22" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
            </svg>
            <strong>{{ $t('reservationInformationText') }}</strong>
          </div>
          <div class="alert-body">
            <p><strong>{{ $t('reservationOfInformation') }}</strong></p>
            <p>
             {{voucherInfo?.voucherCompany?.reservation_info}}
            </p>
            <p style="margin-top: 30px;"><strong>{{ $t('reservationPhoneToReservation') }}</strong></p>
            <p>
              {{voucherInfo?.voucherCompany?.reservation_phone}}
            </p>
          </div>
        </div>

        <a 
          href="" 
          class="ativar-cupom-btn" 
          @click.prevent="$emit('openModal', 'codigo-do-guia')"
          v-if="orderInfo?._OrderPaymentStatus == '1'"
        >
          {{ t('activateVoucher') }}
        </a>
        <a 
          href="" 
          class="denunciar-cupom-btn"
          @click.prevent="$emit('openModal', 'denunciar-cupom')"
          v-if="orderInfo?.guideId"
        >
          {{ t('reportVoucher') }}
        </a>
      </div>
    </div>
  </div>

  <GuideCode
    :orderValidationCode="`${orderInfo?._OrderPaymentStatus == '1' ? orderInfo.OrderValidationCode : ''}`"
    @close-modal="$emit('closeModal')"
    @open-voucher-validated-modal="$emit('openModal', 'cupom-validado')"
    v-if="!skeletonLoading && orderInfo?._OrderPaymentStatus == '1'"
  />
  <ReportVoucher 
    :guideId="orderInfo?.guideId"
    :voucherId="voucherInfo.voucherId"
    @close-modal="$emit('closeModal')"
    v-if="!skeletonLoading && orderInfo?.guideId"
  />
  <VoucherValidated @close-modal="$emit('closeModal')" v-if="!skeletonLoading"/>
</template>

<script lang="ts">
  import { defineComponent, ref, onBeforeMount, computed } from "vue";
  import { useOrderStore , type Order} from "@/stores/customer/order";
  import { useVoucherStore, type Voucher} from "@/stores/customer/voucher";
  import { useRoute } from "vue-router";
  import Skeleton from "@/components/skeleton/SkeletonForm.vue";
  import { useI18n } from "vue-i18n";
  import AppAlert from "@/components/customer/mobile/AppAlert.vue";
  import SwiperImagesCarousel from "@/components/customer/mobile/SwiperImagesCarousel.vue";
  import GuideCode from '@/components/modals/customer/mobile/GuideCode.vue';
  import ReportVoucher from '@/components/modals/customer/mobile/ReportVoucher.vue';
  import VoucherValidated from '@/components/modals/customer/mobile/VoucherValidated.vue';

  export default defineComponent({
    name: "customer-voucher-show",
    components:{
      Skeleton,
      AppAlert,
      SwiperImagesCarousel,
      GuideCode,
      VoucherValidated,
      ReportVoucher
    },
    emits: ['openModal', 'closeModal'],
    setup(props, { emit }) {
      const { t } = useI18n();
      const skeletonLoading = ref(true);
      const route = useRoute();
      const voucherStore = useVoucherStore();
      const voucherId = ref(route.params.voucherId);
      const voucherInfo = ref();
      const orderStore = useOrderStore();
      const orderId = ref(route.params.orderId || null);
      const orderInfo = ref();
      const voucherHeaderImage = ref('');
      const voucherCompanyImage = ref('');
      // const isLoading = ref(true);

      const carouselImages = ref([]);

      const getGoogleMapsUrl = (address) => {
        if (!(address.latitude && address.longitude)) {
          return '';
        }

        return `https://www.google.com/maps/search/?api=1&query=${address.latitude},${address.longitude}`;
      };

      const weekDays = {
        'SUN': t('sunday'),
        'MON': t('monday'),
        'TUE': t('tuesday'),
        'WED': t('wednesday'),
        'THU': t('thursday'),
        'FRI': t('friday'),
        'SAT': t('saturday')
      };

      const getHeaderImage = (voucher) => {
        const coverImg = voucher?.voucherImages.find(img => img.image_type === 'header');

        if (!coverImg) {
          return null;
        }

        return import.meta.env.VITE_APP_API_URL + coverImg.image_path;
      }

      onBeforeMount(async () => {        
        try {
          /* Begin Load Voucher by ID */
            const response = await voucherStore.getVoucherById(voucherId.value);
            voucherInfo.value = response.voucher;

            voucherHeaderImage.value = getHeaderImage(voucherInfo.value);
            voucherCompanyImage.value = import.meta.env.VITE_APP_API_URL + voucherInfo.value.voucherCompany.image;

            if (orderId.value) {
              const { guideOrder } = await orderStore.getCustomerGuideByOrderId(orderId.value);
              orderInfo.value = guideOrder;
            }

            carouselImages.value = voucherInfo.value.voucherImages.filter(img => img.image_type === 'carousel');

            // isLoading.value = false;
            skeletonLoading.value = false;
          /* End Load Voucher by ID */     

        }finally{}
      });

      const isVoucherAvailable = (voucherId: string): boolean => {
        return !orderInfo.value.vouchersPurchasedByCustomer.includes(voucherId);
      }

      return{
        skeletonLoading,
        t,
        voucherInfo,
        voucherHeaderImage,
        voucherCompanyImage,
        weekDays,
        isVoucherAvailable,
        orderId,
        carouselImages,
        orderInfo,
        getGoogleMapsUrl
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
.position-relative {
  position: relative;
}
.justify-content-between {
  justify-content: space-between;
}
.align-items-start {
  align-items: flex-start;
}
.align-items-center {
  align-items: center;
}
.mt-3 {
  margin-top: 1rem;
}

.list-box {
  background-color: #FFF;
  flex-grow: 1;  
  width: 100%;
  padding-top: 110px;
  padding-bottom: 20px;
}
.list-box.no-header {
  padding-top: 20px;
}
.list-box.no-carousel {
  padding-top: 0;
  padding-bottom: 48px;
}
.list-box:not(.no-carousel):last-child {
  padding-top: 40px;
  padding-bottom: 48px;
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
  font-weight: 400;
  font-size: 14px;
  line-height: 22.04px;
  color: #485558;
  text-align: justify;
}
.tag {
  padding: 2px 6px;
  border-radius: 4px;
  font-family: 'Roboto', serif;
  font-weight: 600;
  font-size: 10px;
  line-height: 10px;
}
.titulo-cupom {
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: 'Roboto', serif;
  font-weight: 600;
  font-size: 1rem;
  line-height: 1.875rem;
  margin-bottom: 3.75rem;
}
.titulo-cupom.no-header {
  margin-bottom: 0;
}

.imagem-header-cupom {
  width: calc(100% - 40px);
  height: 150px;
  border-radius: 10px;
  position: absolute;
  left: 50%;
  top: 100%;
  transform: translate(-50%, -40%);
  object-fit: cover;
  object-position: center;
}

.imagem-empresa {
  width: 60px;
  height: 60px;
  border-radius: 5px;
  border: 1px solid #DBDBDB;
}
.local-titulo {
  font-family: 'Raleway', sans-serif;
  font-weight: 600;
  font-size: 12px;
  line-height: 20px;
}
.nome-empresa {
  font-family: 'Roboto', sans-serif;
  font-weight: 600;
  font-size: 14px;
  line-height: 20px;
}

.item-faq {
  margin-bottom: 12px
}
.item-faq .pergunta {
  height: 37px;
  width: 100%;
  border-radius: 10px;
  color: #fff;
  font-weight: 500;
  padding: 0 15px;
  display: flex;
  justify-content: space-between;
  font-weight: 500;
  font-size: 15px;
  align-items: center;
  background: #540FB8;
  z-index: 1;
  position: relative
}
.item-faq .resposta {
  margin-top: -30px;
  border: 1px solid #D9D9D9;
  padding: 40px 12px 12px 12px;
  border-radius: 10px;
}
.item-faq .resposta ul li {
  font-size: 14px;
  line-height: 1.875rem;
  display: flex
}
.item-faq .resposta ul li strong {
  width: 120px;
  display: block
}

.titulo-endereco {
  font-family: 'Roboto', sans-serif;
  font-weight: 600;
  font-size: 14px;
  color: #1A0631;
  margin-bottom: 4px;
}
.texto-endereco {
  font-family: 'Raleway', serif;
  font-weight: 300;
  font-size: 14px;
  line-height: 16.44px;
  color: #485558;
  margin-bottom: 4px;
}
.link-mapa-endereco {
  font-family: 'Roboto', sans-serif;
  font-weight: 400;
  font-size: 12px;
  color: #6D55D9;
  text-decoration: none;
}

.ativar-cupom-btn {
  height: 44px;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  border-radius: 100px;
  background-color: #6D55D9;
  color: #FFF;
  font-family: 'Roboto', sans-serif;
  font-weight: 600;
  font-size: 14px;
  line-height: 20px;
  text-align: center;
  margin: 40px 0 20px;
}
.denunciar-cupom-btn {
  display: block;
  width: 100%;
  font-family: 'Roboto', sans-serif;
  font-weight: 400;
  font-size: 14px;
  color: #F20F25;
  text-align: center;
}

.exige-reserva {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-left: 34px;
  padding: 4px 8px;
  border: 1px solid white;
  border-radius: 6px;
  font-size: 14px;
  color: white;
  background-color: transparent;
  margin-top: 6px;
  cursor: default;
  font-weight: bold;
  white-space: nowrap;
}

.exige-reserva svg {
  width: 16px;
  height: 15px;
  color: white;
}

.alert-container {
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  font-family: Arial, sans-serif;
  width: 100%;
  margin: 0 auto;
  margin-top: 16px;
}

.alert-header {
  background-color: #F3E8FD;
  color: #333333;
  padding: 12px 16px;
  font-weight: bold;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  flex-wrap: wrap;
}

.alert-icon {
  font-size: 16px;
  color: #ffffff;
}

.alert-body {
  background-color: #f9f6ffd2;
  padding: 16px;
  font-size: 14px;
  color: #555; 
}

.alert-body p {
  margin: 8px 0;
}

.alert-body strong {
  display: block;
  font-weight: 600;
}

.alert-body .phone-label {
  margin-top: 30px;
}

/* Responsivo para telas pequenas */
@media (max-width: 400px) {
  .alert-header {
    font-size: 13px;
    padding: 10px 12px;
    flex-direction: column;
    align-items: flex-start;
  }

  .alert-body {
    font-size: 13px;
    padding: 12px;
  }

  .alert-icon {
    font-size: 18px;
    margin-bottom: 4px;
  }
}


</style>