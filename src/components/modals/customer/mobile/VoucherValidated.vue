<template>
  <div class="modal cupom-validado" js-modal="cupom-validado">
    <div class="modal-conteudo">
      <button class="close" @click="$emit('closeModal')">
        <img src="@/assets/mobile/images/close.svg" alt="">
      </button>
      
      <h2>{{ t('validateVoucherMobileTitle') }}</h2>

      <p>{{ t('validateVoucherMobileText') }}</p>

      <a href="#" class="btn roxo" @click.prevent="$emit('closeModal')">{{ t('close') }}</a>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import { useI18n } from "vue-i18n";

export default defineComponent({
  name: "customer-show",
  setup() {
    const { t } = useI18n();

    return { t };
  }
});
</script>