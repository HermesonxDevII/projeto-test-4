<template>
  <div data-animation="default" data-collapse="medium" data-duration="400" data-easing="ease" data-easing2="ease" role="banner" class="navbar w-nav">
    <div class="container w-container">      
      <div class="content-menu">
        <a :href="SITE_URL" target="_blank" class="brand w-nav-brand"><img src="@/assets/auth/images/Logotipo2x_1.png" loading="lazy" alt=""></a>

        <div class="menu-right">
          <LanguageSwitcher :authVersion="true"/>
          <div class="group-mobile">
            <div class="group-button">
              <a :href="`/sign-up${guidePartUrl}`" class="button hide-tablet white w-inline-block" v-if="currentPage != '/sign-up'"><div>{{ t('signUp') }}</div></a>
              <a :href="`/sign-up${guidePartUrl}`" class="button secundary sigin-in white w-inline-block w--current" v-if="currentPage != '/sign-up'">
                <img src="@/assets/auth/images/4213460_account_avatar_head_person_profile_icon-1.svg" loading="lazy" alt="" class="icon-login">
              </a>
              <a :href="`/sign-in${guidePartUrl}`" class="button secundary white w-inline-block w--current" v-if="currentPage != '/sign-in'">
                <img src="@/assets/auth/images/3005767_account_door_enter_login_icon-1.svg" loading="lazy" alt="" class="icon-login">   
              </a>   
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <section class="section-login wf-section">
    <div class="container">
      <div class="content-account">
        <div class="content-text-account">
          <KTIcon icon-name="arrow-left"/>
          <a :href="SITE_URL" class="link-account w-inline-block text-white" style="color:#FFF">
             {{ t('goToSite') }}
          </a>
          <h1 class="h1-text">{{ t('contactUsTitle') }}</h1>
          <p class="paragraph-account">{{ t('contactUsDescription') }}</p>
        </div>
            <router-view></router-view>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import { defineComponent, onMounted } from "vue";
import LayoutService from "@/core/services/LayoutService";
import { useBodyStore } from "@/stores/body";
import { useRoute } from "vue-router";
import { useI18n } from "vue-i18n";
import LanguageSwitcher from "@/components/language-switcher/LanguageSwitcher.vue";

export default defineComponent({
  name: "contact-layout",
  components: {
    LanguageSwitcher
  },
  setup() {
    const { t } = useI18n();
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
    });

    return {
      currentPage,
      SITE_URL,
      guidePartUrl,
      t
    };
  },
});
</script>

<style  lang="scss">
    @import '@/assets/auth/css/normalize.css';
    @import '@/assets/auth/css/webflow.css';
    @import '@/assets/auth/css/doubly.webflow.css';
    @import '@/assets/auth/css/sweetalert2.min';
    @import '@/assets/sass/core/components/_indicator.scss';    

    .fv-plugins-message-container {
        --input-invalid-color: red;
        margin-top: 0px;

        .fv-help-block {
            color: rgb(248, 114, 114);
            font-size: 11px;
            font-weight: 200;
            position: absolute;
            margin-top: -24px;
            margin-left:5px;
        }

        &.valid-feedback,
        &.invalid-feedback {
            display: block;
            font-weight: 400;
            font-size: 11px;
        }
    }

    .menu-right {
      display: flex;
      align-items: center;
      gap: 1.5rem;
    }
</style>
