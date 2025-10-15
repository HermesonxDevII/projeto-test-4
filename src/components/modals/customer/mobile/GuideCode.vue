<template>
  <div class="modal codigo-do-guia" js-modal="codigo-do-guia">
    <div class="modal-conteudo">
      <button class="close" @click="$emit('closeModal')">
        <img src="@/assets/mobile/images/close.svg" alt="">
      </button>

      <h2>{{ t('guideCode') }}</h2>

      <div class="codigo">
        <div class="num" v-for="(validationCodeNum, index) in orderValidationCode.split('')" :key="index">
          {{ validationCodeNum }}
        </div>
      </div>

      <a
        href=""
        class="btn branco"
        @click.prevent="() => copyCode(orderValidationCode)"
        v-html="copyCodeText"
      >
      </a>
      <a
        href=""
        class="btn roxo"
        js-open-modal="cupom-validado"
        @click.prevent="$emit('openVoucherValidatedModal')"
      >
        {{ t('finish') }}
      </a>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue';
import { useI18n } from "vue-i18n";

export default defineComponent({
  name: "guide-code-modal",
  props: {
    orderValidationCode: {
      type: String,
      required: true
    }
  },
  emits: ['openVoucherValidatedModal', 'closeModal'],
  setup() {
    const { t } = useI18n();

    const checkIcon = `<svg width="26" height="24" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
      <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
    </svg>`;

    const exclamationCircleIcon = `<svg width="26" height="24" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
      <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
    </svg>`;

    const copyCodeText = ref(t('copyCode'));

    const copyCode = (code) => {
      navigator.clipboard.writeText(code)
        .then(function() {
          copyCodeText.value = t('copiedCode') + ' ' + checkIcon;

          setTimeout(() => {
            copyCodeText.value = t('copyCode');
          }, 2000);
        })
        .catch(function(error) {
          copyCodeText.value = t('copyCodeError') + ' ' + exclamationCircleIcon;

          setTimeout(() => {
            copyCodeText.value = t('copyCode');
          }, 2000);
        });
    }

    return {
      copyCode,
      copyCodeText,
      t
    }
  }
})
</script>
