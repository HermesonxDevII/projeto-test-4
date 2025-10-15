<template>
  <!--begin::Form-->
  <VForm
      :validation-schema="create"
      @submit="onSubmitCreate"
      class="form fv-plugins-bootstrap5 fv-plugins-framework"
      novalidate
        >
    <div class="card">
      <div class="card-body">           
          <div class="card-header ps-0 border-bottom-0 mb-6">
            <div class="card-title">
              <h2 class="fw-bold">{{ t(String($route.meta.pageTitle)) }}</h2>
            </div>
          </div>          
          <div class="row">
            <div class="col-md-3 mb-7">
                <label class="form-label fs-7">{{ t('businessName') }}</label>
                <Field
                class="form-control"
                type="text"
                name="business_name"
                autocomplete="off"
                />
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="business_name" />
                  </div>
                </div>
            </div>
            <div class="col-md-3 mb-7">
                <label class="form-label fs-7">CNPJ</label>
                <Field
                class="form-control"
                type="text"
                name="cnpj"
                autocomplete="off"
                v-mask-cnpj
                />
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="cnpj" />
                  </div>
                </div>
            </div>
            <div class="col-md-3 mb-7">
              <label class="form-label fs-7">{{ t('country') }}</label>
              <Multiselect 
                v-model="optionsCountryCodes.value" 
                v-bind="optionsCountryCodes" 
                @input="setCountryCodeMultiselect"
              >
                <template v-slot:singlelabel="{ value }">
                  <div class="multiselect-single-label">
                    {{ value.label }}
                  </div>
                </template>
              </Multiselect>

              <Field type="hidden" class="countryCodeMultiselectHidden" v-model="countryIdHidden" name="country_id"></Field>

              <div class="fv-plugins-message-container">
                <div class="fv-help-block">
                  <ErrorMessage name="country_id" />
                </div>
              </div>
            </div>
            <div class="col-md-3 mb-7">
              <label class="form-label fs-7">{{ t('phone') }}</label>
              <div class="input-group mb-5">
                <span class="input-group-text d-flex justify-content-center align-items-center min-w-45px p-0 bg-transparent">
                  <img :src="selectedCountryFlag" alt="Country Flag" class="character-label-icon" v-show="selectedCountryFlag">
                </span>
                <Field
                  class="form-control"
                  type="tel"
                  name="phone1"
                  autocomplete="off"
                />
              </div>
              <div class="fv-plugins-message-container">
                <div class="fv-help-block">
                  <ErrorMessage name="phone1" />
                </div>
              </div> 
            </div>
          </div>
              
          <div class="row">
            <div class="col-md-4 mb-7">
                <label class="form-label fs-7">{{ t('companyEmail') }}</label>
                <Field
                class="form-control"
                type="email"
                name="company_email"
                autocomplete="off"
                />
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="company_email" />
                  </div>
                </div>
            </div> 

            <div class="col-md-4  mb-7">
                <label class="form-label fs-7">{{ t('segments') }}</label>
                <Multiselect 
                  v-model="optionsSegments.value" v-bind="optionsSegments" @input="settMultiselect" >
                </Multiselect>

                <Field type="hidden" class="multiselectHidden" v-model="segmentHidden" name="segments"></Field>

                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="segments" />
                  </div>
                </div>
              </div>
            <div class="col-md-4 mb-7">
                <label class="form-label fs-7">{{ t('responsibleName') }}</label>
                <Field
                class="form-control"
                type="text"
                name="responsible"
                autocomplete="off"
                />
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="responsible" />
                  </div>
                </div>
            </div>             
          </div>
          <div class="card-title mt-3 mb-9">
            <h2 class="fw-bold fs-4">{{ t('address') }}</h2>
          </div>
          <div class="row">
            <div class="col-md-4  mb-7">
                <label class="form-label fs-7">{{ t('addressLine1') }}</label>
                <Field
                class="form-control"
                type="text"
                name="adresses[0]address_line1"
                autocomplete="off"            
                />
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="adresses[0].address_line1" />
                  </div>
                </div>
            </div>
            <div class="col-md-4  mb-7">
                <label class="form-label fs-7">{{ t('addressLine2') }}</label>
                <Field
                class="form-control"
                type="text"
                name="adresses[0]address_line2"
                autocomplete="off"            
                />
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="adresses[0].address_line2" />
                  </div>
                </div>
            </div>
            <div class="col-md-4  mb-7">
                <label class="form-label fs-7">{{ t('neighborhood') }}</label>
                <Field
                class="form-control"
                type="text"
                name="adresses[0]neighborhood"
                autocomplete="off"
                />
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="adresses[0].neighborhood" />
                  </div>
                </div>
            </div> 
            <div class="col-md-4  mb-7">
                <label class="form-label fs-7">{{ t('number') }}</label>
                <Field
                class="form-control"
                type="text"
                name="adresses[0]number"
                autocomplete="off"
                />
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="adresses[0].number" />
                  </div>
                </div>
            </div>
            <div class="col-md-4  mb-7">
                <label class="form-label fs-7">{{ t('zipcode') }}</label>
                <Field
                class="form-control"
                type="text"
                name="adresses[0]zipcode"
                autocomplete="off"
                v-mask="'00000-000'"
                />
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="adresses[0].zipcode" />
                  </div>
                </div>
            </div>
            <div class="col-md-4  mb-7">
                <label class="form-label fs-7">{{ t('complement') }}</label>
                <Field
                class="form-control"
                type="text"
                name="adresses[0]complement"
                autocomplete="off"
                />
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="adresses[0].complement" />
                  </div>
                </div>
              </div>
            <div class="col-md-6  mb-7">
                <label class="form-label fs-7">{{ t('state') }}</label>
                <Field
                class="form-control"
                type="text"
                name="adresses[0]state"
                autocomplete="off"
                />
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="adresses[0].state" />
                  </div>
                </div>
              </div>
            <div class="col-md-6  mb-7">
                <label class="form-label fs-7">{{ t('city') }}</label>
                <Field
                class="form-control"
                type="text"
                name="adresses[0]city"
                autocomplete="off"
                />
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="adresses[0].city" />
                  </div>
                </div>
            </div>    
        
            <div class="col-md-2  mb-7">
              <div class="form-check form-switch">
                <input
                  class="form-check-input"
                  type="checkbox"
                  role="switch"
                  id="requires_reservation"
                  name="requires_reservation"
                  v-model="requiresReservation"
                />
                <label class="form-check-label" for="requires_reservation">
                  {{ t('requiresReservation') }}
                </label>
              </div>
            </div>

            <div class="col-md-4  mb-7" v-show="requiresReservation">
              <label class="form-label fs-7">{{ t('reservationPhone') }}</label>
                  <Field
                  class="form-control"
                  type="tel"
                  name="reservation_phone"
                  id="reservation_phone"
                  autocomplete="off"
                  />

                  <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="reservation_phone" />
                  </div>
                </div>
            </div>
            <div class="col-md-6  mb-7" v-show="requiresReservation">
              <label class="form-label fs-7">{{ t('reservationInfo') }}</label>
                  <Field
                  rows="4"
                  as="textarea"
                  class="form-control"
                  name="reservation_info"
                  id="reservation_info"
                  autocomplete="off"
                  />
            </div>
          </div>              
        </div>      
    </div>  

    <div class="card mt-5">
      <div class="card-body">           
          <div class="card-header ps-0 border-bottom-0 mb-6">
            <div class="card-title">
              <h2 class="fw-bold fs-3"><i class="ki-outline ki-lock-2 fs-4 me-1"></i> {{ t('systemAccessData') }}</h2>
            </div>
          </div>          
          <div class="row">
            <div class="col-md-3 mb-7">
                <label class="form-label fs-7">{{ t('name') }}</label>
                <Field
                class="form-control"
                type="text"
                name="name"
                autocomplete="off"
                />
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="name" />
                  </div>
                </div>
            </div>
            <div class="col-md-3 mb-7">
                <label class="form-label fs-7">{{ t('email') }}</label>
                <Field
                class="form-control"
                type="text"
                name="email"
                autocomplete="off"
                />
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="email" />
                  </div>
                </div>
            </div>
            <div class="col-md-3 mb-7">
                <label class="form-label fs-7">{{ t('password') }}</label>
                <Field
                class="form-control"
                type="password"
                name="password"
                autocomplete="off"
                />
                <div class="fv-plugins-message-container">
                    <div class="fv-help-block">
                        <ErrorMessage name="password" />
                    </div>
              </div>
            </div>
            <div class="col-md-3 mb-7">
                <label class="form-label fs-7">{{ t('confirmPassword') }}</label>
                <Field
                class="form-control"
                type="password"
                name="password_confirmation"
                autocomplete="off"
                />
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="password_confirmation" />
                  </div>
                </div>
            </div>
            <div class="col-md-3 mb-7">
              <div class="form-check form-check-custom form-check-solid">
                <input 
                @change="checkSendByEmail"
                class="form-check-input" 
                type="checkbox" 
                value="" 
                id="flexCheckDefault"                 
                >
                <label class="form-check-label" for="flexCheckDefault">{{ t('sendByEmail') }}</label>
              </div>
              <Field type="hidden" v-model="sendByEmail" name="send_by_email"></Field>
            </div>
          </div>
        </div>
    </div>
     <!--begin::Input group-->
     <div class="row mt-8">
            <!--begin::Col-->
            <div class="col-lg-8 d-flex justify-content-end flex-lg-grow-1">
              <router-link to="/admin/companies" class="btn btn-secondary w-150px me-5">{{ t('cancel') }}</router-link>
              <button
              id="kt_sign_up_submit"
              ref="submitButton"
              type="submit"
              class="btn btn-lg btn-success w-150px"
            >
              <span class="indicator-label">{{ t('save') }}</span>
              <span class="indicator-progress">
                {{ t('Saving') }}...
                <span
                  class="spinner-border spinner-border-sm align-middle ms-2"
                ></span>
              </span>
            </button>
            </div>
            <!--end::Col-->
          </div>
        </VForm>        
  <!--end::Form-->
  </template>
  
  <script lang="ts">
  import { defineComponent, ref, toRefs, reactive, onMounted, computed} from "vue";
  import { ErrorMessage, Field, Form as VForm } from "vee-validate";
  import * as Yup from "yup";
  import Multiselect from "@vueform/multiselect";
  import { useCompanyStore} from "@/stores/admin/company";
  import { useSegmentStore } from "@/stores/admin/segment";
  import {useToast} from 'vue-toast-notification';
  import 'vue-toast-notification/dist/theme-sugar.css';
  import { useRouter } from "vue-router";
  import { useI18n } from "vue-i18n";  
  import { useCountryStore } from "@/stores/country";

  export default defineComponent({
    name: "company-create",   
    components:{
      Field,
      VForm,
      ErrorMessage,
      Multiselect
    },
    setup() {
      const { t } = useI18n();
      const state = reactive({
        fileBlob: null,
      });      

      const router = useRouter();    
      const segmentStore = useSegmentStore();
      const companyStore = useCompanyStore();
      const countryStore = useCountryStore();
      const sendByEmail = ref(false);

      /* Begin Multiselect Segment*/  
      const optionsSegments = ref({
        mode: "tags",
        value: [],
        options: ["Loading..."],
        searchable: true,
        createTag: false,
        label:"segmentName",
        trackBy:"segmentName",
      });
      /* End Multiselect Segment */

      /* Init Multiselect Countries */
      const optionsCountryCodes = ref({
        mode: "single",
        value: [],
        options: ["Loading..."],
        searchable: true,
        createTag: false
      });
      /* End Multiselect Countries */   

      onMounted(async () => {        
        try {
          const { data: segments } = await segmentStore.segments();
          optionsSegments.value.options = segments;

          const { data: countries } = await countryStore.getAllCountries();

          optionsCountryCodes.value.options = countries.map(country => ({ 
            value: country.countryId, 
            label: country.countryName,
            flag: country.countryFlag
          }));
        }finally{}
      })

      const toast = useToast();
      const submitButton = ref<HTMLButtonElement | null>(null);
      const segmentHidden = ref();
      
      const settMultiselect = (e)=>{
        let el = document.querySelector('.multiselectHidden');

        if (el)
            el.removeAttribute('value');

        if(e.length > 0){
          segmentHidden.value = e;
          return;
        }

        segmentHidden.value = undefined;
      };

      const countryIdHidden = ref();
      const selectedCountry = ref();
      const selectedCountryFlag = ref();
      
      const requiresReservation = ref<boolean>(false);

      const setCountryCodeMultiselect = (e) => {
        if(e != null) {
          countryIdHidden.value = e;
          
          selectedCountry.value = optionsCountryCodes.value.options.find(country => country['value'] == e);

          selectedCountryFlag.value = selectedCountry.value.flag;

          return;
        }

        countryIdHidden.value = undefined;
      }

      const create = computed(() => Yup.object().shape({
        business_name: Yup.string().required(t("customRequiredValidation", { field: t("businessName") })).label(t("businessName")),
        cnpj: Yup.string().nullable().label("CNPJ"),
        country_id: Yup.string().required(t("customRequiredValidation", { field: t("country") })).label(t("country")),
        phone1: Yup.string().required(t("customRequiredValidation", { field: t("phone") })).label(t("phone")),
        company_email:Yup.string().min(4, t("minStringValidation", { field: t("companyEmail"), min: 4 })).required(t("customRequiredValidation", { field: t("companyEmail") })).email(t("customEmailValidation", { field: t("companyEmail") })).label(t("companyEmail")),
        segments: Yup.array().required(t("customRequiredValidation", { field: t("segments") })).label(t("segments")),
        responsible: Yup.string().required(t("customRequiredValidation", { field: t("responsibleName") })).label(t("responsibleName")),
        adresses:Yup.array().of(
          Yup.object().shape({
            address_line1: Yup.string().required(t("customRequiredValidation", { field: t("addressLine1") })).label(t("addressLine1")),
            address_line2: Yup.string().nullable().label(t("addressLine2")),
            neighborhood: Yup.string().nullable().label(t("neighborhood")),
            number: Yup.string().nullable().label(t("number")),
            zipcode: Yup.string().required(t("customRequiredValidation", { field: t("zipcode") })).label(t("zipcode")),
            state: Yup.string().nullable().label(t("state")),
            city: Yup.string().required(t("customRequiredValidation", { field: t("city") })).label(t("city")),
          })
        ),
        reservation_phone: Yup.string()
                              .nullable()
                              .when([], {
                                is: () => requiresReservation.value, 
                                then: schema => schema.required(t("customRequiredValidation", { field: t("reservationPhone") })).label(t("reservationPhone")),
                                otherwise: schema => schema.notRequired()
                              }),

        /* ,
        name: Yup.string().required(t("customRequiredValidation", { field: t("name") })).label(t("name")),
        email: Yup.string().min(4, t("minStringValidation", { field: t("email"), min: 4 })).required(t("customRequiredValidation", { field: t("email") })).email().label(t("email")),
        password: Yup.string().required(t("customRequiredValidation", { field: t("password") })).label(t("password")),
        password_confirmation: Yup.string()
                              .required(t("customRequiredValidation", { field: t("confirmPassword") }))
                              .oneOf([Yup.ref("password"), null], t("passwordsMustMatchValidation"))
                              .label(t("confirmPassword")), 
        send_by_email:Yup.bool().nullable() */
      }));   
      
      const checkSendByEmail = (e) => {
        const target = e.target as HTMLInputElement;
        sendByEmail.value = target.checked;
      }

      const onSubmitCreate = async (values: any) => {
        values.requires_reservation = requiresReservation.value;

        submitButton.value!.disabled = true;
        submitButton.value?.setAttribute("data-kt-indicator", "on");
        const data = await companyStore.createCompany(values);      
        const error = Object.values(companyStore.errors);

        if ((!error || error.length == 0) && data.company.companyId) {
          toast.success(
            t('successfullySaved'),
            {
              duration:2000,
              position:"top-right",
              pauseOnHover:true
            }
          );

          router.push({ name: 'edit_company', params: { companyId: data.company.companyId } })

        } else {
          toast.error(          
            t('errorCreating') + error,
            {
              duration:5000,
              position:"top-right",
              pauseOnHover:true
            }
          );        
        }
        submitButton.value?.removeAttribute("data-kt-indicator");
        submitButton.value!.disabled = false;
      };

      return {
        ...toRefs(state),
        create,
        onSubmitCreate,
        submitButton,
        optionsSegments,
        settMultiselect,
        segmentHidden,
        sendByEmail,
        checkSendByEmail,
        t,
        optionsCountryCodes,
        countryIdHidden,
        setCountryCodeMultiselect,
        selectedCountryFlag,
        requiresReservation
      };
    }
  });
 
  </script>
  
  <style scoped>
    .character-label-icon {
      max-height: 16px;
      max-width: 24px;
    }
  </style>