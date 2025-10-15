<template>
  <swiper-container class="bg-white mySwiper" 
    :slidesPerView="'auto'"
    :pagination="{
      clickable: true,
    }"
    :modules="modules"
  >
    <swiper-slide v-for="(img, index) in images" :key="index">
      <img :src="img.url" alt="image" class="slide-img" />
    </swiper-slide>
  </swiper-container>
</template>

<script lang="ts">
  import { ref, defineComponent } from 'vue';
  import type { PropType } from 'vue';

  // Import Swiper Vue.js components
  import { Swiper, SwiperSlide } from 'swiper/vue';

  // Import Swiper styles
  import 'swiper/css';

  import 'swiper/css/pagination';

  // import required modules
  import { Pagination } from 'swiper/modules';

  interface Image {
    image_path: string;
    url?: string;
  }

  export default defineComponent({
    name: 'my-guide-card',
    props: {
      images:{
        type: Array as PropType<Image[]>,
        required:true
      }
    },
    components: {
      Swiper,
      SwiperSlide,
    },
    setup(props) {
      const images = ref<Image[]>(props.images);

      images.value = images.value.map((image, index) => ({
        image_path: image.image_path,
        url: import.meta.env.VITE_APP_API_URL + image.image_path,
      }));

      return {
        modules: [Pagination],
        images
      };
    },
  });

  // export default {
  //   props:{
  //     images:{
  //       type: Array,
  //       required:true
  //     }
  //   },
  //   components: {
  //     Swiper,
  //     SwiperSlide,
  //   },
  //   setup(props) {
  //     const images = ref(props.images);

  //     images.value = images.value.map((image, index) => ({
  //       url: import.meta.env.VITE_APP_API_URL + image.image_path,
  //     }));

  //     return {
  //       modules: [Pagination],
  //       images
  //     };
  //   },
  // };
</script>

<style scoped>
swiper-container::part(container) {
  padding-bottom: 36px;
}
swiper-container::part(bullet) {
  height: 5px;
  width: 34px;
  border-radius: 0;
  background-color: #D9D9D9;
}
swiper-container::part(bullet-active) {
  height: 5px;
  width: 34px;
  border-radius: 0;
  background-color: #682FA8;
}

.bg-white {
  background-color: #FFF;
}
.swiper-slide {
  display: flex;
  justify-content: center;
  padding: 0;
}
.swiper-slide:not(:first-child):not(:last-child) {
  width: 136px;
  padding-left: 10px;
}
.swiper-slide:first-child {
  width: 146px;
  padding-left: 20px;
}
.swiper-slide:last-child {
  width: 156px;
  padding-left: 10px;
  padding-right: 20px;
}
.swiper-slide:only-child {
  padding-left: 20px;
  padding-right: 10px;
}
.slide-img {
  width: 100%;
  height: 126px;
  border-radius: 4px;
  object-fit: cover;
  object-position: center;
}
</style>