<template>  
<div class="modal fade" tabindex="-1" id="validateVoucherModal">
      <div class="modal-dialog mw-650px">
        <!-- Load Periods-->
        <div class="modal-content">
          <div class="modal-header  border-0 pb-0 pt-3">
            <h5 class="modal-title fs-2"></h5>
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
          <div class="modal-body pt-0" v-if="step1">
            <div>
              <h2 class="fs-1 text-center text-dark mb-10">{{ t('insertVoucherCode') }}</h2> 
              <div class="row gx-lg-6 gx-md-5 gx-sm-4 gx-3 mt-10 mb-10 ps-sm-10 pe-sm-10">
                <div class="col-2 text-center">
                    <input
                    class="form-control h-md-70px text-center fs-1 text-dark"
                    id="d1"
                    ref="d1"
                    type="tel"
                    v-model="digit[0]"
                    autocomplete="off"
                    maxlength="1"
                    @input="nextFocus('d2')"
                    @keyup.enter="validateCode"
                    />
                </div>    
                <div class="col-2 text-center">
                    <input
                    class="form-control h-md-70px text-center fs-1 text-dark"
                    id="d2"
                    type="tel"
                    v-model="digit[1]"
                    autocomplete="off"
                    maxlength="1"
                    @input="nextFocus('d3')"
                    @keyup.enter="validateCode"
                    />
                </div>
                <div class="col-2 text-center">
                    <input
                    class="form-control h-md-70px text-center fs-1 text-dark"
                    id="d3"
                    type="tel"
                    name="digt[]"
                    v-model="digit[2]"
                    autocomplete="off"
                    maxlength="1"
                    @input="nextFocus('d4')"
                    @keyup.enter="validateCode"
                    />
                </div>
                <div class="col-2 text-center">
                    <input
                    class="form-control h-md-70px text-center fs-1 text-dark"
                    id="d4"
                    type="tel"
                    v-model="digit[3]"
                    autocomplete="off"
                    maxlength="1"
                    @input="nextFocus('d5')"
                    @keyup.enter="validateCode"
                    />
                </div>
                <div class="col-2 text-center">
                    <input
                    class="form-control h-md-70px text-center fs-1 text-dark"
                    id="d5"
                    type="tel"
                    v-model="digit[4]"
                    autocomplete="off"
                    maxlength="1"
                    @input="nextFocus('d6')"
                    @keyup.enter="validateCode"
                    />
                </div>
                <div class="col-2 text-center">
                    <input
                    class="form-control h-md-70px text-center fs-1 text-dark"
                    id="d6"
                    type="tel"
                    v-model="digit[5]"
                    autocomplete="off"
                    maxlength="1"
                    @input="nextFocus('d7')"
                    @keyup.enter="validateCode"
                    />
                </div>         
              </div> 
              <div class="row mt-10 mb-10 ps-10 pe-10 ps-md-0 pe-md-0">
                <div class="col-12 ps-10 pe-10 ps-md-13 pe-md-13" v-if="errorCode">
                  <div
                      class="
                        alert alert-dismissible
                        bg-light-danger
                        border border-danger
                        d-flex
                        flex-column flex-sm-row
                        w-100
                        p-5
                        mb-10
                        text-danger
                        flex-center
                      "
                  >
                    <div class="d-flex flex-column pe-0 pe-sm-10">
                      <span
                      >{{ messageErrorCode }}</span
                      >
                    </div>
                  </div>
                </div>
                <div class="col-12 text-center mt-4">
                    <button
                    @click="validateCode"
                    disabled
                    ref="sendButton"
                    type="button"
                    class="btn btn-lg fw-bold btn-primary w-100 w-md-50 radius-100"
                  >
                    <span class="indicator-label">{{ t('confirm') }}</span>
                    <span class="indicator-progress">
                      Validando...
                      <span
                        class="spinner-border spinner-border-sm align-middle ms-2"
                      ></span>
                    </span>
                  </button>
                </div>                
            </div> 
            </div>
          </div>

          <div class="modal-body pt-0" v-if="step2">
            <h3 class="fs-2 text-center text-success">{{ t('vouchersAvailable') }}</h3>
            
            <div class="d-flex flex-wrap mt-7 mb-7">
                <div class="min-w-50 py-3 px-4 me-2">
                    <div class="fs-6 text-gray-800 fw-semibold">{{ t('customer') }}</div>
                    <div class="fw-semobold text-gray-600">{{ voucherCompanyInfo.customerName }}</div>
                  </div>
                <div class=" min-w-125px py-3 px-4 me-2">
                  <div class="fs-6 text-gray-800  fw-semibold">{{ t('email') }}</div>
                  <div class="fw-semobold text-gray-600">{{ voucherCompanyInfo.customerEmail }}</div
                ></div>
            </div>
            <div class="row me-1 ms-1 mt-7">
                <div class="col-12 col-md-12">
                  <h3 class="fs-6 text-left text-primary">{{ t('selectWantedVoucher') }}</h3>

                  <select class="form-select form-select-solid bg-light-primary text-primary" @input="selectPeriods" v-model="selectVouchers">
                    <option value="">--</option>
                    <option :value="option.id" :disabled="usedVouchers.includes(option.id)" v-for="(option, index) in voucherCompanyInfo.vouchers" :key="index">
                      {{ option.title.toUpperCase() }} {{ (usedVouchers.includes(option.id)) ? ' (Cupom Utilizado)' : '' }}
                    </option>
                  </select>
                </div>                 
              </div>

              <div class="row" v-if="skeletonLoading">
                <div class="col-12 col-md-10">
                  <Skeleton :loading="skeletonLoading" :count="1"></Skeleton>  
                </div>
              </div>           
              <div class="row me-1 ms-1 mt-7" v-else>
                <div class="col-12 ps-4 pe-4 " v-if="errorPeriod">
                  <div
                      class="
                        alert alert-dismissible
                        bg-light-danger
                        border border-danger
                        d-flex
                        flex-column flex-sm-row
                        w-100
                        p-5
                        mb-10
                        text-danger
                        flex-center
                      "
                  >
                    <div class="d-flex flex-column pe-0 pe-sm-10">
                      <span
                      >{{ messagPeriod }}</span
                      >
                    </div>
                  </div>
                </div>
                <div class="col-12 col-md-12" v-if="hasInfo">
                  <p class="fs-4">{{ t('whenToUse') }} {{ voucherInfo.length }}</p>
                  <!-- Begin voucher Periods -->
                  <div class=" row py-4" v-for="(item, index) in voucherInfo.voucherPeriods" :key="index">
                        <!--begin periods  -->
                        <div class="symbol symbol-50px col-12 col-md-4">
                            <span class="symbol-label fs-4 fw-bold w-100 bg-primary-active text-white"  >{{ (item.label) || `${item.start_time} - ${item.final_time}` }}</span>   
                        </div>
                        <div class="symbol symbol-50px me-2 col-1 col-md-1 w-50px mt-5 mt-md-0 me-5 me-md-2" v-for="(day, index2) in weekdays" :key="index2">
                            <span :class="`symbol-label fs-4 fw-bold  ${(item.days_week.includes(day.value))? `text-primary border-primary border bg-opacity-50`:`text-gray-400`}`"  >{{ day.initial }}</span>   
                        </div>                         
                </div> 

                <p class="fs-4 mt-5 mb-6">{{ voucherInfo.voucherDescription }}</p>   
                <p class="fs-4 fw-bold text-center">{{ t('voucherApproveMsg') }} {{ voucherInfo.length }}</p>

                <div class="row">

                <div class="col-6 text-start mt-4">
                    <button
                    @click="goStep(2)"
                    type="button"
                    class="btn btn-lg fw-bold btn-danger w-100 rounded-1"
                  >
                    <span class="indicator-label">{{ t('cancel') }}</span>
                  </button>
                </div>     
                <div class="col-6 text-end mt-4">
                    <button
                    @click="voucherValidate"
                    ref="sendButton"
                    type="button"
                    class="btn btn-lg fw-bold btn-success w-100 radius-100"
                  >
                    <span class="indicator-label">{{ t('yesValidateVoucher') }}</span>
                    <span class="indicator-progress">
                      {{ t('validating') }}...
                      <span
                        class="spinner-border spinner-border-sm align-middle ms-2"
                      ></span>
                    </span>
                  </button>
                </div>
              </div></div>
                  <!-- End voucher Periods -->
              </div>

              <div class="row ms-1" v-if="!hasInfo">
                <div class="col-4 text-start mt-5" >
                    <button
                    @click="goStep(1)"
                    ref="sendButton"
                    type="button"
                    class="btn btn-lg fw-bold btn-light w-100 rounded-1"
                  >
                    <span class="indicator-label">{{ t('back') }}</span>
                  </button>
                </div> 
              </div>
            </div>  

            <div class="modal-body" v-if="step3">
              <div class="row" v-if="skeletonLoading">
                <div class="col-12 col-md-10 text-left">
                  <p class="text-primary ms-5">{{ t('validating') }}...</p>
                  <Skeleton :loading="skeletonLoading" :count="1"></Skeleton>  
                </div>
              </div>  
              <div class="row mb-10 mt-10" v-if="errorValidate">
                <div class="col-12 text-center mb-8  px-md-20">
                  <i class="bi bi-x-lg fs-4x fw-normal text-danger"></i>
                </div>
                <div class="col-12 text-center mt-5 px-md-20" >
                    <h3>{{ messageErrorValidate }}</h3>
                </div>
                <div class="col-12 text-center mt-5" >
                        <button
                        @click="goStep(1)"
                        ref="sendButton"
                        type="button"
                        class="btn btn-lg fw-bold btn-primary w-md-50 rounded-1 mt-8"
                      >
                        <span class="indicator-label">{{ t('close') }}</span>
                      </button>
                    </div> 
              </div>

              <div class="row mb-10 mt-10" v-if="validateSuccess">
                <div class="col-12 text-center mb-8  px-md-20">
                  <i class="bi bi-check2-circle fs-4x fw-normal text-success"></i>
                </div>
                <div class="col-12 text-center mt-5 px-md-20" >
                    <h3>{{ messageSuccess }}</h3>
                </div>
                <div class="col-12 text-center mt-5" >
                        <button                        
                        type="button"
                        class="btn btn-lg fw-bold btn-primary w-md-50 rounded-1 mt-8"
                        data-bs-dismiss="modal"
                        aria-label="Close"
                      >
                        <span class="indicator-label">{{ t('close') }}</span>
                      </button>
                    </div> 
              </div>
              
            </div>
        
          <div class="modal-footer  border-0">
            
          </div>
        
        <!-- End Action Modal --> 
  </div>
</div>
</div>
  </template>
  
  <script lang="ts">
  import { computed, defineComponent, ref } from "vue";
  import Skeleton from "@/components/skeleton/SkeletonModal.vue";
  import { weekDays } from "@/core/data/weekdays";
  import { useVoucherStore , type Voucher} from "@/stores/company/voucher";
  import { useI18n } from "vue-i18n";

  export default defineComponent({
    name: "validate-voucher",
    components: {
        Skeleton
    },
    setup(props) {  
        const { t } = useI18n();
        const voucherStore = useVoucherStore();
        const skeletonLoading = ref(false);
        const selectVouchers = ref('');
        const voucherCompanyInfo = ref();
        const usedVouchers = ref<any>([]);
        const voucherInfo = ref<any>([]);
        const hasInfo = ref(false);
        const step1 = ref(true);
        const step2 = ref(false);
        const step3 = ref(false);
        const digit = ref([]);
        const sendButton = ref<HTMLButtonElement | any>('disabled');
        const errorCode = ref(false);          
        const messageErrorCode = ref(''); 
        const errorPeriod = ref(false);  
        const messagPeriod = ref('');
        const validateSuccess = ref(false);
        const messageSuccess = ref('');
        const errorValidate = ref(false);
        const messageErrorValidate = ref('');

        const weekdays = computed(() => weekDays.map(wd => {
          return Object.assign({}, wd, { initial: t(wd.initial) });
        }));

        const checkDigits = (myself=false) => {
          let filtered = digit.value.filter(function (el) {
            return el != '';
          });

          sendButton.value!.disabled = true;

          if(filtered.length == 6) {
            sendButton.value!.disabled = false;
            if(!myself)
              validateCode();
            return true;
          }

          return false;
        }

        const nextFocus = (id) => {
          let el = (<HTMLInputElement>document.getElementById(id));
          checkDigits();

          if(id != 'd7' && el?.value == "")
            el?.focus();

          errorCode.value = false;
          messageErrorCode.value = '';
        }

        const validateCode = async ()  => {            
          let code = digit.value.join("");
          errorCode.value = false;
          messageErrorCode.value = '';

          if(!code || !checkDigits(true)) {
            errorCode.value = true;
            messageErrorCode.value = 'Ops, é necessário preencher os 6 dígitos.';
            return false;
          }
          sendButton.value!.disabled = true;
          sendButton.value?.setAttribute("data-kt-indicator", "on");
          const valid = await voucherStore.getVouchersByValidationCode(code);          

          if(valid.voucher.length == 0) {
            errorCode.value = true;
            messageErrorCode.value = t('incorrectVoucherCodeMsg');
          }else{          
            step1.value = false;
            voucherCompanyInfo.value = valid.voucher;  
                
            if(valid.voucher.OrderIsExpired == true) {
              step1.value = true;
              errorCode.value = true;
              messageErrorCode.value = t('guideExpiredMsg');
            }else {              
              if(valid.voucher.usedVouchers.length > 0)
                usedVouchers.value = valid.voucher.usedVouchers
              step2.value = true;
            }
          }
          sendButton.value?.removeAttribute("data-kt-indicator");
          sendButton.value!.disabled = false;
        }

        const selectPeriods = async (e)  => {
          skeletonLoading.value = true
          errorPeriod.value = false;
          messagPeriod.value = '';
          
          let voucherId = e.target.value;

          selectVouchers.value = voucherId

          if(voucherId == "") {
            hasInfo.value = false;
            skeletonLoading.value = false
            return;
          }       

          const {voucher} = await voucherStore.getVoucherById(voucherId);

          if(voucher.voucherPeriods.length > 0) {              
              voucherInfo.value = voucher;
              hasInfo.value = true;
            }else{
              hasInfo.value = false;
              errorPeriod.value = true;
              messagPeriod.value = 'O sistema encontrou um problema ao consultar os detalhes desse Voucher selecionado, se o problema persistir entre em contato com a nossa equipe.';
            }
          skeletonLoading.value = false
        }

        const goStep = (step) => {
          if(step == 1) {
            step1.value = true;
            step2.value = false;
            step3.value = false;
            digit.value = [];
            errorPeriod.value = false;
            messagPeriod.value = '';
            selectVouchers.value = ''
          }else if(step ==2) {
            hasInfo.value = false;
            step3.value = false;
            selectVouchers.value = ''
          }
        }

        const voucherValidate = async () => {
          sendButton.value!.disabled = true;
          sendButton.value?.setAttribute("data-kt-indicator", "on");
          skeletonLoading.value = true;
          let orderId = voucherCompanyInfo.value.orderId;
          let guideId = voucherCompanyInfo.value.guideId;
          let customerId = voucherCompanyInfo.value.customerId;
          let voucherId = voucherInfo.value.voucherId;

          step1.value = false;
          step2.value = false;
          step3.value = true;

          const validate = await voucherStore.validate(orderId, guideId, customerId, voucherId);
          if(validate.status == false) {
            errorValidate.value = true;
            messageErrorValidate.value = t('voucherValidationErrorMsg')
          }else{
            errorValidate.value = false;
            validateSuccess.value = true;
            messageSuccess.value = t('voucherValidationSuccessMsg');
          }
          skeletonLoading.value = false;
        }

        return {
            skeletonLoading,
            voucherCompanyInfo,
            selectVouchers,
            weekdays,
            validateCode,
            digit,
            nextFocus,
            sendButton,
            errorCode,
            messageErrorCode,
            errorPeriod,
            messagPeriod,
            step1,
            step2,
            step3,
            selectPeriods,
            voucherInfo,
            usedVouchers,
            hasInfo,
            goStep,
            voucherValidate,
            messageSuccess,
            errorValidate,
            messageErrorValidate,
            validateSuccess,
            t
        }        
    },
  });
  </script>
  