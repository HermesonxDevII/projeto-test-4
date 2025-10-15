<template>
<div class="language-selector" :class="{ 'auth-version': authVersion  }">
  <div class="selected-language" @click="toggleDropdown">
    {{ currentLangugeLocale.short }}
  </div>
  <ul class="language-dropdown" v-show="dropdownVisible">
    <li 
      v-for="(country, index) in countries"
      :key="index"
      @click="setLang(index)"
    >
      {{ country.short }}
    </li>
  </ul>
</div>
</template>

<script lang="ts">
import { getAssetPath } from '@/core/helpers/assets';
import { useAuthUserStore } from '@/stores/authUser';
import { computed, defineComponent, onBeforeMount, onMounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRoute } from "vue-router";

export default defineComponent({
  name: "language-switcher",
  props: {
    authVersion: { type: Boolean, required: false, default: false }
  },
  setup(props) {
    const i18n = useI18n();
    const dropdownVisible = ref(false);
    const authVersion = ref(props.authVersion);
    const route = useRoute();
    const { t } = useI18n();
    const authUserStore = useAuthUserStore();
    const currentUserInfo = ref();

    const countries = {
      en: {
        flag: getAssetPath("media/flags/united-states.svg"),
        name: "English",
        short: 'EN'
      },
      ptBr: {
        flag: getAssetPath("media/flags/brazil.svg"),
        name: "Português",
        short: 'PT'
      },
    };

    onBeforeMount(async () => {
      try {
        /* Begin Load User */
        const data = await authUserStore.me();
        
        if (data) {
          currentUserInfo.value = data.user;
        }

        setDefaultLang();
        /* End Load User */ 
      }finally{}
    });

    const camelCase = (str: string): string => {
      return str.toLowerCase().replace(/\W+(.)/g, (match, chr) => {
        return chr.toUpperCase();
      });
    };

    const userLang = camelCase(navigator.language);
    const langParam = route.query.lang ?? '';

    const hasLang = (lang: string): boolean => {
      return Object.keys(countries).includes(lang);
    };

    const setDefaultLang = () => {
      if (langParam && hasLang(langParam as string)) {
        setLang((langParam as string));
        return;
      }

      if (currentUserInfo.value && hasLang(currentUserInfo.value.userLanguage.languageShortCode)) {
        setLang(currentUserInfo.value.userLanguage.languageShortCode);
        return;
      }

      if (localStorage.getItem("lang")) {
        setLang((localStorage.getItem("lang") as string));
        return;
      }

      if (hasLang(userLang)) {
        setLang(userLang);
        return;
      }

      setLang("en");
    };

    const pageTitle = computed(() => {
      return (route.meta.pageTitle as string);
    });

    const updateUserLang = (userId: string, lang: string) => {
      authUserStore.changeUserLang(userId, lang)
        .catch(({ response }) => {
          localStorage.setItem("lang", currentUserInfo.value.userLanguage.languageShortCode);
          i18n.locale.value = currentUserInfo.value.userLanguage.languageShortCode;
          document.title = `${t(pageTitle.value, 2)} - ${import.meta.env.VITE_APP_NAME}`;
        });
    }

    const setLang = (lang: string): void => {
      localStorage.setItem("lang", lang);
      i18n.locale.value = lang;
      document.title = `${t(pageTitle.value, 2)} - ${import.meta.env.VITE_APP_NAME}`;
      dropdownVisible.value = false;

      if (currentUserInfo.value && currentUserInfo.value.userLanguage.languageShortCode !== i18n.locale.value) {
        updateUserLang(currentUserInfo.value.userId, lang);
      }
    };

    const currentLanguage = (lang: string): boolean => {
      return i18n.locale.value === lang;
    };

    const toggleDropdown = () => {
      dropdownVisible.value = !dropdownVisible.value;
    };

    const currentLangugeLocale = computed(() => {
      return countries[i18n.locale.value];
    });
  
    return{
      countries,
      setLang,
      currentLanguage,
      currentLangugeLocale,
      toggleDropdown,
      dropdownVisible,
      authVersion
    }
  }
});

</script>

<style scoped>
.language-selector {
  position: relative;
  display: inline-block;
  z-index: 2;  
}
.selected-language:hover {
  background-color: rgb(237, 237, 255);
}
.selected-language {
  cursor: pointer;
  padding: 18px;
  background-color: #FFF;
  border-radius: 8px;
}
.selected-language img {
  border-radius: 4px;
}
.language-dropdown {
  position: absolute;
  list-style: none;
  margin: 4px 0 0;
  padding: 0;
  background-color: #fff;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
  border-radius: 10px;
  width: 100%;
  padding: 4px;
}

.language-selector img {
  width: 20px;
  border-radius: 4px;
}

.language-dropdown li {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 10px;
  cursor: pointer;
}

.language-dropdown li:hover {
 background-color: rgb(245, 245, 245);
 border-radius: 10px;
}

.language-dropdown li:last-child {
  border-bottom: none;
}

.auth-version .selected-language {
  padding: 4px;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #282c2d;
}
.auth-version .language-dropdown li {
  padding: 4px;
  color: #282c2d;
}
.auth-version .language-dropdown li + li {
  margin-top: 8px;
}
.auth-version img {
  border-radius: 50%;
}

@media (max-width: 991px) {
  .selected-language {
    padding: 14px;
  }
}
</style>
