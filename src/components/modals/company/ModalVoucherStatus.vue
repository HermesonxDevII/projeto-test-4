<template>  
  <div class="modal fade" tabindex="-1" id="voucherStatus">
  <div class="modal-dialog mw-650px">
    <!-- Begin Used Vouchers -->
    <div class="modal-content">
      <div 
      class="modal-header"
      :class="(!skeletonLoading) ? 'justify-content-end' : ''">
      
        <h5 class="modal-title fs-5 text-primary" v-if="skeletonLoading"><span
                    class="spinner-border spinner-border-sm align-middle me-3"
                  ></span> Carregando...</h5>
                    <h5 class="modal-title fs-2 me-3" v-else >
                      <span class="badge badge-light-info fs-6 text-white" v-if="statusVoucher == 1">{{ t('usedSingular') }}</span>
                      <span class="badge badge-success fs-6 text-white" v-else>{{ t('available') }}</span>
                    </h5>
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
          <div v-if="statusVoucher == 1">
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
          <div v-else>
            <h3 class="fs-2 text-center text-success">{{ t('thisVoucherIsAvailable') }}</h3>
            
            <div class="d-flex  mt-10 mb-7">
                <div class="w-50 w-md-90  py-3 px-4 me-2">
                    <div class="fs-6 text-gray-800 fw-semibold">{{ t('customer') }}</div>
                    <div class="fw-semobold text-gray-600">{{ voucherCompanyInfo.customerName }}</div>
                  </div>
                <div class=" min-w-125px py-3 px-4 me-2">
                  <div class="fs-6 text-gray-800  fw-semibold">{{ t('email') }}</div>
                  <div class="fw-semobold text-gray-600">{{ voucherCompanyInfo.customerEmail }}</div
                ></div>                
            </div>
          </div>
        </div>        
      </div>
      <div class="modal-footer">
        <button
          type="button"
          class="btn btn-light"
          data-bs-dismiss="modal"
        >
          Fechar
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
    name: "voucher-status",
    props: {
            voucherCompany: {
                type:Object
            },
            prepareModal:{
                type: Boolean
            },
            statusVoucher:{
                type: Number,
                default: 0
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
  