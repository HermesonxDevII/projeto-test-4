<template>
  <router-view 
    @open-modal="(modal) => openModal(modal)"
    @close-modal="closeModal"
  ></router-view>
</template>

<script lang="ts">
import { defineComponent, onMounted } from "vue";
import LayoutService from "@/core/services/LayoutService";
import { useBodyStore } from "@/stores/body";
import { useRoute } from "vue-router";
import AppAlert from "@/components/customer/mobile/AppAlert.vue";

export default defineComponent({
  name: "mobile-layout",
  components: {
    AppAlert,
  },
  setup() {
    const store = useBodyStore();
    const route = useRoute();
    const guideId = route.query.guide;
    const guidePartUrl = (guideId)?'?guide='+guideId:'';
    const currentPage = route.path;
    const SITE_URL = import.meta.env.VITE_APP_SITE_URL;

    onMounted(() => {
      LayoutService.emptyElementClassesAndAttributes(document.body);

      store.addBodyClassname("app-blank");
      store.addBodyClassname("bg-body");
      store.addBodyClassname("content-app");
    });

    const openModal = (modal: String) => {
      document.querySelectorAll('[js-modal]').forEach(function(el) {
        el.classList.remove('active');
      });

      const contentApp = document.querySelector('#app');
      const modalEl = document.querySelector('[js-modal].' + modal)

      if (contentApp) {
        contentApp.classList.add('content-app');
        contentApp.classList.add('bg');
      }

      if (modalEl) {
        modalEl.classList.add('active');
      }
    }
    
    const closeModal = () => {
      const contentApp = document.querySelector('#app');

      if (contentApp) {
        contentApp.classList.remove('bg');
      }

      document.querySelectorAll('[js-modal]').forEach(function(modal) {
        modal.classList.remove('active');
      });
    }

    return {
      currentPage,
      SITE_URL,
      guidePartUrl,
      openModal,
      closeModal
    };
  },
});
</script>

<style lang="scss">
  @import '@/assets/mobile/css/style.css';
  @import '@/assets/mobile/css/vue-image-crop-upload-mobile.css';
</style>

<style scoped>
#pagina {
  background-color: #FFF;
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
.list-box {
  background-color: #FFF;
  padding-bottom: 84px;
  flex-grow: 1;  
  width: 100%;
}
</style>
