<template>
  <a :href="link" class="item-guia">
    <img :src="guideImg" alt="Imagem do guia" v-if="guideImg">
    <img src="@/assets/mobile/images/placeholder.png" alt="Imagem do guia" v-else>
    <div class="info">
      <div class="guide-top-content">
        <strong>{{ title }}</strong>
        <span class="guide-price" v-if="price && currency">{{ 
          new Intl.NumberFormat(
            currency && currency !== 'brl' ? 'en-US' : 'pt-BR', 
            { 
              style: 'currency', 
              currency: currency || 'BRL' 
            }
          ).format(price)
        }}</span>
      </div>
      <p>{{ guideDescription }}</p>
      <span>{{ t('companyCount', companyCount).toUpperCase() }}</span>
    </div>
  </a>
</template>

<script lang="ts">
import { computed, defineComponent } from 'vue';
import { useI18n } from "vue-i18n";

export default defineComponent({
  name: 'my-guide-card',
  props: {
    link: { type: String, required: true },
    img: { type: String, required: false, default: '' },
    title: { type: String, required: true },
    description: { type: String, required: true },
    companyCount: { type: Number, required: true },
    price: { type: Number, required: false },
    currency: { type: String, required: false },
  },
  setup(props) {
    const { t } = useI18n();
    const guideImg = computed(() => {
      if (!props.img) {
        return '';
      }

      return import.meta.env.VITE_APP_API_URL + props.img
    });

    const guideDescription = computed(() => limitText(props.description, 100));

    const limitText = (text: string, limit: number): string => {
      if (text.length <= limit) {
        return text;
      }

      return text.substring(0, limit) + '...';
    }

    return {
      guideImg,
      guideDescription,
      t
    };
  }
})
</script>

<style scoped>
.info {
  flex: 1;
}
.guide-top-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}
#explorar .content .item-guia .info .guide-price {
  color: #70b873;
  font-weight: 700;
  font-size: 12px;
  font-family: "Roboto", sans-serif;
}
</style>