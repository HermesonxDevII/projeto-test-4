<template>
  <!--begin::Navbar-->
  <div class="app-navbar flex-shrink-0"> 
    <!--begin::Theme mode-->
    <div class="app-navbar-item ms-1 ms-md-3">
      <LanguageSwitcher/>

      <!--begin::Menu toggle-->
      <a
        href="#"
        class="btn btn-icon btn-custom btn-icon-muted btn-active-light btn-active-color-primary w-30px h-30px w-md-40px h-md-40px d-none"
        data-kt-menu-trigger="{default:'click', lg: 'hover'}"
        data-kt-menu-attach="parent"
        data-kt-menu-placement="bottom-end"
        
      >
        <KTIcon
          v-if="themeMode === 'light'"
          icon-name="night-day"
          icon-class="theme-light-show fs-2 fs-md-1"
        />
        <KTIcon
          v-else
          icon-name="moon"
          icon-class="theme-dark-show fs-2 fs-md-1"
        />
      </a>
      <!--begin::Menu toggle-->
      <KTThemeModeSwitcher />
    </div>
    <!--end::Theme mode-->
    <!--begin::User menu-->
    <div class="app-navbar-item ms-1 ms-md-3 cursor-pointer" id="kt_header_user_menu_toggle">
      <div class="d-flex align-items-center rounded p-2 bg-white p-2" data-kt-menu-trigger="{default: 'click', lg: 'click'}" data-kt-menu-attach="parent" data-kt-menu-placement="bottom-end">          
            <!--begin:Info-->                    
            <div class="me-4 ms-2">
                <span class="text-dark text-hover-primary fs-6 fw-bold">{{ currentUserInfo.userName }}</span>
            </div>
            <!--end:Info--> 
            <i class="ki-outline ki-down fs-2 text-gray-500  me-4"></i>   
            <!--begin::User-->
            <div class="cursor-pointer symbol symbol-35px symbol-lg-45px" v-if="userPhotoProfile">
              <img :src="userPhotoProfile" alt="user" />                  
            </div>  
            <div class="cursor-pointer symbol symbol-35px symbol-lg-45px" v-else>
              <div class="symbol-label fs-2 fw-bold bg-warning text-primary">
                {{ currentUserInfo.userNameInitial }}
              </div>              
            </div>  
            <!--end::User-->                              
        </div>
      <KTUserMenu />
      <!--end::Menu wrapper-->
    </div>
    <!--end::User menu-->    
  </div>
  <!--end::Navbar-->
</template>

<script lang="ts">
import { computed, defineComponent, ref } from "vue";
import KTUserMenu from "@/layouts/main-layout/menus/UserAccountMenu.vue";
import KTThemeModeSwitcher from "@/layouts/main-layout/theme-mode/ThemeModeSwitcher.vue";
import { ThemeModeComponent } from "@/assets/ts/layout";
import { useThemeStore } from "@/stores/theme";
import { useAuthStore } from "@/stores/auth";
import { useI18n } from "vue-i18n";
import { getAssetPath } from "@/core/helpers/assets";
import LanguageSwitcher from "@/components/language-switcher/LanguageSwitcher.vue";

export default defineComponent({
  name: "header-navbar",        
  components: {
    KTUserMenu,
    KTThemeModeSwitcher,
    LanguageSwitcher,
  },
  setup() {
    const i18n = useI18n();
    const store = useThemeStore();
    const authStore = useAuthStore();
    const currentUserInfo = ref();
    const userPhotoProfile = ref();
    currentUserInfo.value = authStore.getUserInfo();
    userPhotoProfile.value = authStore.getCurrentUserPhoto();
    
    const themeMode = computed(() => {
      if (store.mode === "system") {
        return ThemeModeComponent.getSystemMode();
      }
      return store.mode;
    });

    i18n.locale.value = localStorage.getItem("lang")
      ? (localStorage.getItem("lang") as string)
      : "en";

    const countries = {
      en: {
        flag: "media/flags/united-states.svg",
        name: "English",
      },
      ptBr: {
        flag: "media/flags/brazil.svg",
        name: "Português",
      },
    };

    const setLang = (lang) => {
      localStorage.setItem("lang", lang);
      i18n.locale.value = lang;
    };

    const currentLanguage = (lang) => {
      return i18n.locale.value === lang;
    };

    const currentLangugeLocale = computed(() => {
      return countries[i18n.locale.value];
    });

    return {
      themeMode,
      currentUserInfo,
      userPhotoProfile,
      setLang,
      currentLanguage,
      currentLangugeLocale,
      getAssetPath,
    };
  },
});
</script>
