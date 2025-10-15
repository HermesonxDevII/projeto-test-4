<template>
  <div id="explorar">
    <div class="topo">
      <div class="container">
        <AppAlert/>

        <h1>{{ t('exploreOurGuides') }}</h1>

        <form action="">

          <div class="input">
            <input type="text" :placeholder="t('searchVouchers')" v-model="guideSearch" @keyup="filterGuides">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M8.16667 14.8333C11.8486 14.8333 14.8333 11.8486 14.8333 8.16667C14.8333 4.48477 11.8486 1.5 8.16667 1.5C4.48477 1.5 1.5 4.48477 1.5 8.16667C1.5 11.8486 4.48477 14.8333 8.16667 14.8333Z" stroke="#540F87" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M16.5 16.5L12.875 12.875" stroke="#540F87" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>

          <div class="filtrar">
            <svg width="15" height="16" viewBox="0 0 15 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g clip-path="url(#clip0_1454_25460)">
                <path d="M14 1.5H9V6.5H14V1.5Z" stroke="#282C2D" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M14 9.5H9V14.5H14V9.5Z" stroke="#282C2D" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M6 9.5H1V14.5H6V9.5Z" stroke="#282C2D" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M6 1.5H1V6.5H6V1.5Z" stroke="#282C2D" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
              </g>
              <defs>
                <clipPath id="clip0_1454_25460">
                  <rect width="15" height="15" fill="white" transform="translate(0 0.5)"/>
                </clipPath>
              </defs>
            </svg>

            <!-- <svg width="12" height="6" class="seta" viewBox="0 0 12 6" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1.5 0.75L6 5.25L10.5 0.75" stroke="#282C2D" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg> -->

            <select style="width: 100%;" v-model="categoryId" @change="filterGuides">
              <option value="" selected>{{ t('allCategories') }}</option>
              <option
                v-for="(category, index) in optionsCategories"
                :key="index"
                :value="category.categoryId"
              >{{ category.categoryName }}</option>
            </select>
          </div>
        </form>

      </div>
    </div>

    <div class="container list-box" id="guides-list">
      <div class="content">

        <GuideItemCard
          v-for="(guide, index) in guideList"
          :key="index"
          :link="`${actionShow}/${guide.guideId}`"
          :img="guide.guidethumbImage"
          :title="guide?.guideTitle || ''"
          :description="guide.guideDescription"
          :companyCount="guide._companies"
          :price="guide.guidePrice"
          :currency="guide.guideCurrency.currencyCode.toString()"
        />
      </div>

      <BottomNavbar/>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, onBeforeMount, onMounted, ref } from "vue";
import Multiselect from "@vueform/multiselect";
import BottomNavbar from "@/layouts/mobile-layout/bottom-navbar/BottomNavbar.vue";
import GuideItemCard from "@/components/customer/mobile/GuideItemCard.vue";
import { useCategoryStore, type Category } from "@/stores/customer/category";
import { useGuideStore, type Guide } from "@/stores/customer/guide";
import { useRoute } from "vue-router";
import { useI18n } from "vue-i18n";
import AppAlert from "@/components/customer/mobile/AppAlert.vue";

export default defineComponent({
  name: "mobile-customer-voucher-results",
  components: {
    BottomNavbar,
    GuideItemCard,
    Multiselect,
    AppAlert
  },
  setup() {
    const { t } = useI18n();
    const route = useRoute();
    const categoryStore = useCategoryStore();
    const guideStore = useGuideStore();
    const actionShow = ref(route.meta.actionShow);
    const optionsCategories = ref<Category[]>([]);
    const guideList = ref<Guide[]>([]);
    const categoryId = ref('');
    const guideSearch = ref('');
    const page = ref(1);
    const isTheLastPage = ref(false);
    const isPageLoading = ref(false);

    /* Init Multiselect Categories */  
    // const optionsCategories = ref({
    //   mode: "tags",
    //   value: [""],
    //   options: ["Loading..."],
    //   searchable: true,
    //   createTag: false,
    // });

    onBeforeMount(async () => {
      //Load Categories
      const categoryData = await categoryStore.categories();
      optionsCategories.value.push(...categoryData.data);

      //Load Guides
      getGuides();
    });

    onMounted(() => {
      const listEl = document.querySelector('body');

      if (listEl) {
        document.addEventListener('scroll', async(e) => {
          if (isPageLoading.value) {
            return;
          }

          if(listEl.scrollTop + listEl.clientHeight >= listEl.scrollHeight) {
            await getGuides();
          }
        });      
      }
    });

    const getGuides = async () => {
      if (isTheLastPage.value || isPageLoading.value) { return; }

      isPageLoading.value = true;

      const { data, meta } = await guideStore.getGuides({
        search: guideSearch.value,
        categoryId: categoryId.value,
        page: page.value
      });

      guideList.value.push(...data);

      isTheLastPage.value = meta.current_page === meta.last_page;
      page.value++;

      isPageLoading.value = false;
    }

    const filterGuides = () => {
      page.value = 1;
      isTheLastPage.value = false;
      isPageLoading.value = false;
      guideList.value = [];

      getGuides();
    }

    return {
      actionShow,
      categoryId,
      guideSearch,
      optionsCategories,
      guideList,
      filterGuides,
      t
    };
  },
});
</script>

<style scoped>
#explorar .topo, #explorar .topo h1 {
  padding-top: 28px;
}
.list-box {
  background-color: #FFF;
  padding-bottom: 84px;
  flex-grow: 1;  
  width: 100%;
}
</style>