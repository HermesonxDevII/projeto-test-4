<template>  
  <div class="modal fade" tabindex="-1" id="voucherPeriods">
  <div class="modal-dialog mw-650px">
    <!-- Load Periods-->
    <div class="modal-content" v-if="statusVoucher">
      <div class="modal-header">
        <h5 class="modal-title fs-5 text-primary" v-if="skeletonLoading"><span
                    class="spinner-border spinner-border-sm align-middle me-3"
                  ></span> Carregando voucher...</h5>
        <h5 class="modal-title fs-2" v-else>{{ voucherCompanyInfo.voucherTitle }}</h5>
        <!--begin::Close-->
        <div
          class="btn btn-sm btn-icon btn-active-color-primary"
          data-bs-dismiss="modal"
          aria-label="Close"
        >
        <KTIcon icon-name="cross" icon-class="fs-1" />
        </div>
        <!--end::Close-->
      </div>
      <div class="modal-body">
        <SkeletonModal :loading="skeletonLoading" :count="1" v-if="skeletonLoading" />  
        <div v-else>
            <p class="fs-4">{{ t('whenToUse') }}</p>
            <!-- Begin voucher Periods -->
            <div class="d-flex flex-sm-stack flex-wrap gap-2 py-4" v-for="(item, index) in voucherCompanyInfo.voucherPeriods" :key="index">
                  <!--begin periods  -->
                  <div class="symbol symbol-50px">
                      <span class="symbol-label fs-4 fw-bold w-150px bg-primary-active text-white"  >{{ (item.label) || `${item.start_time} - ${item.final_time}` }}</span>   
                  </div>
                  <div class="symbol symbol-50px" v-for="(day, index2) in weekdays" :key="index2">
                      <span :class="`symbol-label fs-4 fw-bold  ${(item.days_week.includes(day.value))? `text-primary border-primary border bg-opacity-50`:`text-gray-400`}`"  >{{ day.initial }}</span>   
                  </div>
            </div>
            <!-- End voucher Periods -->

            <p class="fs-4 mt-5">{{ voucherCompanyInfo.voucherDescription }}</p>        
        </div>        
      </div>
      <div class="modal-footer">
        <button
          type="button"
          class="btn btn-light"
          data-bs-dismiss="modal"
        >
          {{ t('close') }}
        </button>
      </div>
    </div>
    <!-- End Load Periods-->

    <!-- Begin Used Vouchers -->
    <div class="modal-content" v-else>
      <div 
      class="modal-header"
      :class="(!skeletonLoading) ? 'justify-content-end' : ''">
      
        <h5 class="modal-title fs-5 text-primary" v-if="skeletonLoading"><span
                    class="spinner-border spinner-border-sm align-middle me-3"
                  ></span> Carregando...</h5>
                    <h5 class="modal-title fs-2 me-3" v-else ><span class="badge badge-light-info fs-6 text-white">Utilizado</span></h5>
                    <!--begin::Close-->
                    <div
                      class="btn btn-sm btn-icon btn-active-color-primary"
                      data-bs-dismiss="modal"
                      aria-label="Close"
                    >
                    <KTIcon icon-name="cross" icon-class="fs-1" />
                    </div>
                    <!--end::Close-->
      </div>
      <div class="modal-body">
        <SkeletonModal :loading="skeletonLoading" :count="1" v-if="skeletonLoading" />  
        <div v-else>
            <h3 class="fs-2 text-center text-light-info">{{ t('thisVoucherHasBeenAlreadyUsed') }}</h3>
            
            <div class="d-flex flex-wrap mt-10 mb-7">
                <div class="min-w-125px py-3 px-4 me-2">
                    <div class="fs-6 text-gray-800 fw-semibold">{{ t('customer') }}</div>
                    <div class="fw-semobold text-gray-600">{{ voucherCompanyInfo.customerName }}</div>
                  </div>
                <div class=" min-w-125px py-3 px-4 me-2">
                  <div class="fs-6 text-gray-800  fw-semibold">{{ t('email') }}</div>
                  <div class="fw-semobold text-gray-600">{{ voucherCompanyInfo.customerEmail }}</div
                ></div>
                <div class="min-w-125px py-3 px-4 me-2">
                  <div class="fs-6 text-gray-800 fw-semibold">{{ t('date') }}</div>
                  <div class="fw-semobold text-gray-600">{{ voucherCompanyInfo.date }}</div
                ></div>
                <div class="min-w-125px py-3 px-4">
                  <div class="fs-6 text-gray-800 fw-semibold">{{ t('hour') }}</div>
                  <div class="fw-semobold text-gray-600">{{ voucherCompanyInfo.time }}</div
                ></div>
            </div>
        </div>        
      </div>
      <div class="modal-footer">
        <button
          type="button"
          class="btn btn-light"
          data-bs-dismiss="modal"
        >
          {{ t('close') }}
        </button>
      </div>
    </div>
    <!-- End Used Vouchers -->
  </div>
</div>
  </template>
  
  <script lang="ts">
  import { defineComponent, ref, onBeforeUpdate, computed } from "vue";
  import SkeletonModal from "@/components/skeleton/SkeletonModal.vue";
  import { weekDays } from "@/core/data/weekdays";
  import { useI18n } from "vue-i18n";

  export default defineComponent({
    name: "periods-modal",
    props: {
            voucherCompany: {
                type:Object
            },
            prepareModal:{
                type: Boolean
            },
            statusVoucher:{
                type: Boolean,
                default: true
            }
        },
    components: {
        SkeletonModal
    },
    setup(props) {  
      const { t } = useI18n();

      const skeletonLoading = ref(true);
      const voucherCompanyInfo = ref();

      const weekdays = computed(() => weekDays.map(wd => {
        return Object.assign({}, wd, { initial: t(wd.initial) });
      }));

      onBeforeUpdate(() => {
          skeletonLoading.value=props.prepareModal;
          voucherCompanyInfo.value = props.voucherCompany?.voucher;
          skeletonLoading.value=props.prepareModal;
      });     

      return {
          skeletonLoading,
          voucherCompanyInfo,
          weekdays,
          t
      }
    },
  });
  </script>
  