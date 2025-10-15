import type { App } from "vue";
import VueMask from '@devindex/vue-mask';

/**
 * Initialize VueApexChart component
 * @param app vue instance
 */
export function initVueMask(app: App<Element>) {
  app.use(VueMask);
}
