<template>
  <div class="modal restaurante-selecionado" js-modal="restaurante-selecionado">

    <div class="modal-conteudo">
      
      <button class="close" @click="$emit('closeModal')">
        <img src="@/assets/mobile/images/close.svg" alt="">
      </button>

      <SkeletonModal :loading="skeletonLoading" :count="1" v-if="skeletonLoading" />
      <div v-else>

        <h2>{{ voucher.voucherTitle }}</h2>
        <div v-if="!hideStatus">
          <div class="tag finalizado" v-if="!isAvailable">Utilizado</div>
          <div class="tag ativo" v-else>Disponível</div>
        </div>
        <h3>{{ t('voucherAvailabilityMobileText') }}</h3>

        <div
          class="item-faq"
          v-for="(weekDay, index) in brazilianVoucherWeekDaysSorted"
          :key="index"
        >
          <button class="pergunta" @click="accordionHandler">
            {{ weekDay.name }}
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M5 7.5L10 12.5L15 7.5" stroke="white" stroke-width="1.67" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
          <div class="resposta">
            <ul>
              <li v-for="(period, index2) in weekDay.periods" :key="index2">
                <strong>{{ period.label }}</strong> {{ period.start_time }} às {{ period.final_time }}
              </li>
            </ul>
          </div>
        </div>

        <div class="texto">
          <p>{{ voucher.voucherDescription }}</p>
        </div>

        <a
          v-if="!hideVoucherCodeButton"
          class="btn roxo" 
          js-open-modal="codigo-do-guia" 
          @click.prevent="showVoucherCodeModal"
        >{{ t('use') }} Doubly</a>

      </div>
    </div>

  </div>
</template>

<script lang="ts">
import { defineComponent, onBeforeUpdate, ref } from 'vue'
import { weekDays } from "@/core/data/weekdays";
import SkeletonModal from "@/components/skeleton/SkeletonModal.vue";
import { useI18n } from "vue-i18n";

interface BrazilianWeekDay {
  order:Number;
  name:String;
  periods: [
    {
      id?:string;
      voucher_id:string;
      start_time:string;
      final_time:string;
      days_week:string;
      label?:string;
      created_at?:string;
      updated_at?:string;
    }
  ];
}

interface VoucherPeriod {
  id?:string;
  voucher_id:string;
  start_time:string;
  final_time:string;
  days_week:string[];
  label?:string;
  created_at?:string;
  updated_at?:string;
}

export default defineComponent({
  name: "voucher-info-modal",
  props: {
    voucher: {
      type: Object
    },
    prepareModal: {
      type: Boolean
    },
    isAvailable: {
      type: Boolean
    },
    hideStatus: {
      type: Boolean
    },
    hideVoucherCodeButton: {
      type: Boolean
    }
  },
  components: {
    SkeletonModal
  },
  emits: ['openCodeGuideModal', 'closeModal'],
  setup(props, { emit }) {
    const { t } = useI18n();
    const skeletonLoading = ref(true);
    const voucherWeekDays = ref<string[]>([]);
    const voucher = ref();
    const brazilianVoucherWeekDaysSorted = ref<BrazilianWeekDay[]>([]);
    const isAvailable = ref();
    const hideStatus = ref(false);
    const hideVoucherCodeButton = ref(false);

    onBeforeUpdate(() => {
      skeletonLoading.value = props.prepareModal;

      voucher.value = props.voucher;
      brazilianVoucherWeekDaysSorted.value = prepareWeekDays(voucher.value);
      isAvailable.value = props.isAvailable;
      hideStatus.value = props.hideStatus;
      hideVoucherCodeButton.value = props.hideVoucherCodeButton;
      skeletonLoading.value = props.prepareModal;
    });   

    const showVoucherCodeModal = () => {
      emit('openCodeGuideModal');
    }

    const accordionHandler = (event) => {
      let faqItem = event.target.parentElement;

      if(faqItem.classList.contains('active')){
        faqItem.classList.remove('active');
        return;
      }

      document.querySelectorAll('.item-faq').forEach(function(item) {
        item.classList.remove('active');
      });

      faqItem.classList.add('active');
    }

    const prepareWeekDays = (voucher) => {
      voucherWeekDays.value = [];

      voucher.voucherPeriods.forEach((voucherPeriod: VoucherPeriod) => {
        voucherPeriod.days_week.forEach(dayWeek => {
          if (!voucherWeekDays.value.includes(dayWeek)) {
            voucherWeekDays.value.push(dayWeek);
          }
        })
      });

      const brazilianWeekDays = {
        "MON": {
          order: 0,
          name: t('monday')
        },
        "TUE": {
          order: 1,
          name: t('tuesday')
        },
        "WED": {
          order: 2,
          name: t('wednesday')
        },
        "THU": {
          order: 3,
          name: t('thursday')
        },
        "FRI": {
          order: 4,
          name: t('friday')
        },
        "SAT": {
          order: 5,
          name: t('saturday')
        },
        "SUN": {
          order: 6,
          name: t('sunday')
        },
      }

      const brazilianVoucherWeekDays = voucherWeekDays.value.map((voucherWeekDay: string) => {
        brazilianWeekDays[voucherWeekDay]['periods'] = voucher.voucherPeriods.filter(voucherPeriod => voucherPeriod.days_week.includes(voucherWeekDay));
        return brazilianWeekDays[voucherWeekDay];
      });

      brazilianVoucherWeekDays.sort(function (a, b) {
        if (a.order > b.order) {
          return 1;
        }

        if (a.order < b.order) {
          return -1;
        }

        return 0;
      });

      return brazilianVoucherWeekDays.map(brazilianVoucherWeekDay => brazilianVoucherWeekDay);
    }

    return {
      skeletonLoading,
      accordionHandler,
      brazilianVoucherWeekDaysSorted,
      showVoucherCodeModal,
      voucher,
      weekDays,
      isAvailable,
      hideStatus,
      hideVoucherCodeButton,
      t
    }
  }
})
</script>

<style scoped>
.modal-conteudo {
  overflow-y: auto;
  max-height: 100%;
}
</style>
