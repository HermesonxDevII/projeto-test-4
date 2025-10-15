import { createApp } from "vue";
import { createPinia } from "pinia";
import { Tooltip } from "bootstrap";
import App from "./App.vue";

import router from "@/router/index";
import ElementPlus from "element-plus";
import i18n from "@/core/plugins/i18n";

//imports for app initialization
import ApiService from "@/core/services/ApiService";
import { initInlineSvg } from "@/core/plugins/inline-svg";
import { initVeeValidate } from "@/core/plugins/vee-validate";
import { initVueMask } from "@/core/plugins/vue-mask";
import { initKtIcon } from "@/core/plugins/keenthemes";
import { register } from 'swiper/element/bundle';

import "@/core/plugins/prismjs";

const app = createApp(App);

app.use(createPinia());
app.use(router);
app.use(ElementPlus);

ApiService.init(app);
initInlineSvg(app);
initKtIcon(app);
initVeeValidate();
initVueMask(app);

app.use(i18n);

app.directive("tooltip", (el) => {
  new Tooltip(el);
});

register();

app.mount("#app");
