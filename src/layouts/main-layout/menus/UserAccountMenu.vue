<template>
  <!--begin::Menu-->
  <div
    class="menu menu-sub menu-sub-dropdown menu-column menu-rounded menu-gray-600 menu-state-bg-light-primary fw-semobold py-4 fs-6 w-275px"
    data-kt-menu="true"
  >
    <!--begin::Menu item-->
    <div class="menu-item px-3">
      <div class="menu-content d-flex align-items-center px-3">
        <!--begin::Avatar-->
        <div class="symbol symbol-50px me-5" v-if="userPhotoProfile">
          <img alt="Logo" :src="userPhotoProfile" />
        </div>
        <div class="symbol symbol-50px  me-5" v-else>
          <div class="symbol-label fs-2 fw-bold bg-warning text-primary">
            {{ currentUserInfo.userNameInitial }}
          </div>
        </div>
        <!--end::Avatar-->

        <!--begin::Username-->
        <div class="d-flex flex-column">
          <div class="fw-bold d-flex align-items-center fs-5">
            {{ currentUserInfo.userName }}
            <span class="badge badge-light-primary fw-bold fs-8 px-2 py-1 ms-2" v-if="currentUserInfo.userRoleId == 1"
              >{{ currentUserInfo.userRole }}</span
            >
          </div>
          <span class="fw-semobold text-muted text-hover-primary fs-7"
            >{{ currentUserInfo.userEmail }}</span
          >
        </div>
        <!--end::Username-->
      </div>
    </div>
    <!--end::Menu item-->

    <!--begin::Menu separator-->
    <div class="separator my-2"></div>
    <!--end::Menu separator-->

    <!--begin::Menu item-->
    <div class="menu-item px-5">
      <div v-if="currentUserInfo.userRoleId == 1">
        <router-link :to="`/admin/users/edit/${currentUserInfo.userId}`" class="menu-link px-5">
          {{ t('myProfile') }}
        </router-link>
      </div>
      <div v-else-if="currentUserInfo.userRoleId == 2">
        <router-link to="/customer/my-profile/edit" class="menu-link px-5">
          {{ t('myProfile') }}
        </router-link>
      </div>
      <div v-else-if="currentUserInfo.userRoleId == 3">
        <router-link to="/company/my-profile/edit" class="menu-link px-5">
          {{ t('myProfile') }}
        </router-link>
        <router-link to="/company/my-company/edit" class="menu-link px-5">
          {{ t('myCompany') }}
        </router-link>
      </div>
      <div v-else-if="currentUserInfo.userRoleId == 4">
        <router-link to="/partner/my-profile/edit" class="menu-link px-5">
          {{ t('myProfile') }}
        </router-link>
      </div>     
    </div>
    <!--end::Menu item-->

    <!--begin::Menu separator-->
    <div class="separator my-2"></div>
    <!--end::Menu separator-->

    <!--begin::Menu item-->
    <div class="menu-item px-5">
      <a @click="signOut()" class="menu-link px-5">{{ t('logout') }}</a>
    </div>
    <!--end::Menu item-->
  </div>
  <!--end::Menu-->
</template>

<script lang="ts">
import { getAssetPath } from "@/core/helpers/assets";
import { computed, defineComponent, ref } from "vue";
import { useI18n } from "vue-i18n";
import { useAuthStore } from "@/stores/auth";
import { useRouter } from "vue-router";

export default defineComponent({
  name: "kt-user-menu",
  components: {},
  setup() {
    const router = useRouter();
    const i18n = useI18n();
    const { t } = useI18n();
    const store = useAuthStore();

    const currentUserInfo = ref();
    currentUserInfo.value = store.getUserInfo();

    const userPhotoProfile = ref();
    currentUserInfo.value = store.getUserInfo();
    userPhotoProfile.value = store.getCurrentUserPhoto();

    i18n.locale.value = localStorage.getItem("lang")
      ? (localStorage.getItem("lang") as string)
      : "en";

    const countries = {
      en: {
        flag: getAssetPath("media/flags/united-states.svg"),
        name: "English",
      },
      ptBr: {
        flag: getAssetPath("media/flags/brazil.svg"),
        name: "Português",
      },
    };

    const signOut = () => {
      store.logout();
      //router.push({ name: "sign-in" });
      document.location = '/sign-in'
    };

    const setLang = (lang: string) => {
      localStorage.setItem("lang", lang);
      i18n.locale.value = lang;
    };

    const currentLanguage = computed(() => {
      return i18n.locale.value;
    });

    const currentLangugeLocale = computed(() => {
      return countries[i18n.locale.value as keyof typeof countries];
    });

    return {
      signOut,
      setLang,
      currentLanguage,
      currentLangugeLocale,
      countries,
      getAssetPath,
      currentUserInfo,
      userPhotoProfile,
      t
    };
  },
});
</script>
