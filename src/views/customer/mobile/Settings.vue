<template>
  <div id="pagina" class="d-flex flex-column h-100vh">
    <div class="topo">
      <div class="container">
        <AppAlert/>
        <div class="grid">
          <a href="/customer/dashboard">
            <svg width="10" height="18" viewBox="0 0 10 18" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 17L1 9L9 1" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </a>
          <h1>{{ t('settings') }}</h1>
          <div></div>
        </div>
      </div>
    </div>

    <div class="container list-box">

      <div class="links-configuracoes">
        <a href="/customer/my-profile/edit/">
          <svg width="17" height="20" viewBox="0 0 17 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M15.6667 19V17C15.6667 15.9391 15.2804 14.9217 14.5927 14.1716C13.9051 13.4214 12.9725 13 12 13H4.66667C3.69421 13 2.76158 13.4214 2.07394 14.1716C1.38631 14.9217 1 15.9391 1 17V19" stroke="#6D55D9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M8.33268 9C10.3577 9 11.9993 7.20914 11.9993 5C11.9993 2.79086 10.3577 1 8.33268 1C6.30764 1 4.66602 2.79086 4.66602 5C4.66602 7.20914 6.30764 9 8.33268 9Z" stroke="#6D55D9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          {{ t('myProfile') }}
        </a>
        <a @click="signOut">
          <svg width="19" height="20" viewBox="0 0 19 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M14.5351 5.75659C15.5313 6.75313 16.2096 8.02269 16.4844 9.40474C16.7591 10.7868 16.6179 12.2193 16.0785 13.5211C15.5392 14.8229 14.6259 15.9355 13.4543 16.7183C12.2826 17.5011 10.9052 17.9189 9.4961 17.9189C8.087 17.9189 6.70955 17.5011 5.5379 16.7183C4.36625 15.9355 3.45302 14.8229 2.91368 13.5211C2.37434 12.2193 2.2331 10.7868 2.50783 9.40474C2.78256 8.02269 3.46092 6.75313 4.45714 5.75659" stroke="#6D55D9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M9.5 2.08328V9.99995" stroke="#6D55D9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          {{ t('logout') }}
        </a>
      </div>


      <div class="versao">
        <span>{{ t('appVersion') }}</span>
        <span>10.20.3</span>
      </div>

    </div>

  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { useAuthStore } from "@/stores/auth";
import { useI18n } from "vue-i18n";
import AppAlert from '@/components/customer/mobile/AppAlert.vue';

export default defineComponent({
  name: 'mobile-settings',
  components: {
    AppAlert
  },
  setup() {
    const { t } = useI18n();
    const store = useAuthStore();

    const signOut = () => {
      store.logout();
      //router.push({ name: "sign-in" });
      document.location = '/sign-in'
    };

    return {
      signOut,
      t
    }
  },
})
</script>

<style scoped>
#pagina .topo,
#pagina .topo .grid {
  padding-top: 28px;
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