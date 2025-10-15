<template>
  <div class="app-alert" v-show="appAlertShow">
    <div class="d-flex justify-content-end mb-1">
      <a class="close-modal-btn" @click.prevent="closeAppAlert()">
        <svg width="6" height="6" viewBox="0 0 6 6" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M5.09603 0.428589L0.392029 5.57145" stroke="#BBC8CC" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M0.392029 0.428589L5.09603 5.57145" stroke="#BBC8CC" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </a>
    </div>

    <div class="d-flex justify-content-between align-items-center gap-3">
      <div class="d-flex align-items-center gap-3">
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
          <rect width="28" height="28" fill="url(#pattern0_3905_2811)"/>
          <defs>
          <pattern id="pattern0_3905_2811" patternContentUnits="objectBoundingBox" width="1" height="1">
          <use xlink:href="#image0_3905_2811" transform="scale(0.03125)"/>
          </pattern>
          <image id="image0_3905_2811" width="32" height="32" xlink:href="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAQ8SURBVHgBvVddaBxVFD7n3s2mKSnWVhApwqpF8YeSsjH+Q1TwRZtf9kHR2Nak4FNtQcEgKIZCoQhanxTrLmq1tDTNbjVNpdS/1qDNboIVir4khUpTWE1q2mx2M/eenp3NZmcmM7uTNO3H7sz9Ofecb+4995x7EebwavOZjoCQAfAJEUCtDWNoBtXk/t5HL8ASgcVCx6ah/6uCYpVZIf5xD5JFgkqDrM35gqHgghR0URl0XKA8Fo3XDc6NXhSBCSawGq4XZCpNG4qiV6eyHx06+fg/4IfAKy+c+TdYLdfAMoIIrvBzb9rI7E4knpxykxElKoiwzGCNtay2+7ZATWpzy2AIyhLwtWJLJAK4Xorqn91IiJJQBQpU+GuicfavAR76PhG9xwM/4/opLuc8NaD5v1OIYP/mlmGbnwUs+ssuAWk9iii6UWW+2+eynluaUw8ogB0BCZ3zRp08EO9Hoj1c7LJyM8FOOMFO6LoLmNx5rbKNsb7HxqACtrQmDwrEiNfnkOYdLkR43+G64Xzd6oSeSrXSH/gxnkcV0nZ+XfHqRwFoKLWzWLf6gDtjgnSsr/5j8IlPe+svEtKJcjIBiS+/2HT2drNcMkSuHLSiQWcbO1KI4x87n1wLWu+Jxeu/tvbPztBwcAW2gAfyvqpzV5/m14HSEnjMQSCA93W2JzdEIgdlsU2g6pZSPisF1PGwe5xjhAAJZZC3VFNT1Wjqhwpgtvfy5Iys0uvPv9aWOisDmNIGNZm7kuickeFt6ICswnAlvfzlG3wRMBmjSTrEz5BStInL00rhG7G+jXudSaer7feHFeLzlXRyPAnaCSD4CsWk6Zwm8RIbH3H2RZ75dZ0B8oCwpUtPSBsBBCo/hEyH3BWNh99x6+5sSYZJ4iGWu8vPp/D3GjYCBOWTkSJ4OxYP73a2Nzb+sOLuNbe8yfze4mqtv3nMxwOctREolwzZ6aJuxre2jbQi6h5m/6Bfw0Uw4YyNgLckTV+6rLoXGk/uQtCF9iUkcs4tp30R4JPN8f4fG8atbe3P/fIIgW5my38WzmdzO0GzH+W3DOJDlfRensgecxBwd10h8Kiz7fD3T/3GL08jW9tScebR5NXP4X3syE9PmBHWeiBxzeasaNFHFTYw4d2Z9ynoKVaFrecmgBdplGN5b7Fu3YY3ngFbmM3pji+/rZ9cQMB7CfDdrvZkHceBSfABvrDcSrMQWWDb1E472Pgpa7s1FHvNQEgDbvd7ZiYFtoUtNJqJa2f0SPhDp7zvq9iSULhhjeVmjNe/6m8YcBO5MQTm5lLxAfS/S5mexGn3S4mNwHLcSsxIwluQU/Y3muCTLxLhPyqNMQls2zZUlR2H4LyWojK0KS6wtF5S2XGV0qN8p/ybnfWv6Sk6un9g40lYxI6a//DWhhNrV66srXETUsHsvJzMVROw1Lo7Vut0Oj31ecJ7ev3gGoQapMXjymkpAAAAAElFTkSuQmCC"/>
          </defs>
        </svg>
        <div>
          <h6 class="app-alert-title">{{ t('appDownloadAlertTitle') }}</h6>
          <p class="app-alert-text">{{ t('appDownloadAlertText') }}</p>
        </div>
      </div>
      <button class="app-download-btn" @click.prevent="checkAppInstalled">{{ t('appDownloadAlertBtnDownload') }}</button>
    </div>
  </div>
</template>
  
<script lang="ts">
  import { defineComponent, onMounted, ref } from "vue";
  import { useI18n } from "vue-i18n";
  
  export default defineComponent({
    name: "app-alert",
    setup() {
      const { t } = useI18n();
      const appAlertShow = ref(false);
      const appUrl = ref('');
      const mobileOS = ref('');

      const expiresCookie = new Date();
      expiresCookie.setHours(expiresCookie.getHours() + 2);

      const getMobileOS = () => {
        const userAgent = navigator.userAgent || navigator.vendor;

        // Detecta o iOS
        if (/iPad|iPhone|iPod/.test(userAgent)) {
          return 'iOS';
        }

        // Detecta o Android
        if (/android/i.test(userAgent)) {
          return 'Android';
        }

        return 'unknown';
      }

      const getCookie = (cname) => {
        let name = cname + "=";
        let decodedCookie = decodeURIComponent(document.cookie);
        let ca = decodedCookie.split(';');
        for(let i = 0; i <ca.length; i++) {
          let c = ca[i];
          while (c.charAt(0) == ' ') {
            c = c.substring(1);
          }
          if (c.indexOf(name) == 0) {
            return c.substring(name.length, c.length);
          }
        }
        return undefined;
      }

      const setCookie = (key, value, expiresAt = '') => {
        let cookieDescription = `${key}=${value}`;
        
        if (expiresAt != '') {
          const expires = new Date(expiresAt).toUTCString();

          cookieDescription += `; expires=${expires}`;
        }

        document.cookie = cookieDescription += '; path=/';
      }

      const checkAppInstalled = () => {
        window.location.href = "doubly://";

        setTimeout(function() {
          window.location.href = appUrl.value;
        }, 500);
      }

      const closeAppAlert = () => {
        appAlertShow.value = false;
        setCookie('hasBeenAppDownloadAlertClosed', true, expiresCookie.toISOString());
      }

      onMounted(() => {
        mobileOS.value = getMobileOS();

        if (mobileOS.value === 'iOS' || mobileOS.value === 'Android') {
          const showAlert = getCookie('hasBeenAppDownloadAlertClosed') === undefined;

          appAlertShow.value = showAlert;

          appUrl.value = mobileOS.value === 'iOS' 
            ? "https://apps.apple.com/eg/app/doubly-guias-e-cupons/id6499453605"
            : "https://play.google.com/store/apps/details?id=br.com.doubly.mobile&hl=pt_BR";
        }
      });

      return {
        closeAppAlert,
        appAlertShow,
        checkAppInstalled,
        t,
      };
    }
  });
</script>

<style lang="scss">
  @import url('https://fonts.googleapis.com/css2?family=Open+Sans&display=swap');
</style>

<style scoped>
.d-flex {
  display: flex;
}
.gap-3 {
  gap: 8px;
}
.justify-content-end {
  justify-content: end;
}
.justify-content-between {
  justify-content: space-between;
}
.align-items-center {
  align-items: center;
}
.ms-auto {
  margin-left: auto;
}
.mb-1 {
  margin-bottom: 4px;
}
.app-alert {
  border-radius: 14px;
  background-color: #FFF;
  padding: 0px 10px 18px;
  width: 100%;
  z-index: 3;
  border: 1px solid #8C9497;
}
.app-alert-title {
  font-family: 'Raleway', serif;
  font-weight: 600;
  font-size: 12px;
  color: #1A0631;
}
.app-alert-text {
  font-family: 'Open Sans', serif;
  font-weight: 400;
  font-size: 10px;
  color: #8C9497;
}
.app-download-btn {
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 100px;
  padding: 8px 16px;
  background-color: #70B873;
  font-size: 12px;
  font-weight: 600;
  font-family: 'Roboto', serif;
  color: #FFFFFF;
}  
</style>
  