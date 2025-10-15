<template>
<Skeleton :loading="skeletonLoading" :count="2"></Skeleton>
  <!--begin::Form-->
  <VForm
          v-if="!skeletonLoading"
          class="form fv-plugins-bootstrap5 fv-plugins-framework"
          novalidate
          @submit="onSubmitUpdate"
          :validation-schema="update"
        >
    <div class="card">
      <div class="card-body">           
          <div class="card-header ps-0 border-bottom-0 mb-6">
            <div class="card-title">
              <h2 class="fw-bold">{{ t(`${$route.meta.caption}`) }}</h2>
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
                v-model="companyInfo.companyBusinessName"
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
                v-model="companyInfo.companyCnpj"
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
                v-model="optionsCountries.value" 
                v-bind="optionsCountries" 
                @input="setCountryIdMultiselect"
              >
                <template v-slot:singlelabel="{ value }">
                  <div class="multiselect-single-label">
                    <img class="character-label-icon" :src="value.flag" />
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
                <Field
                class="form-control"
                type="text"
                name="phone1"
                autocomplete="off"
                v-mask-phone.br
                v-model="companyInfo.companyPhone"
                />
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
                v-model="companyInfo.companyEmail"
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
                v-model="optionsSegments.initialValues"
                v-bind="optionsSegments" 
                @input="settMultiselect"
                label="segmentName"
                >
                </Multiselect>

                <Field 
                type="hidden" 
                class="multiselectHidden" 
                v-model="segmentHidden" name="segments"></Field>

                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="segments" />
                  </div>
                </div>
              </div>
            <div class="col-md-4 mb-7">
                <label class="form-label fs-7">{{ t('responsible') }}</label>
                <Field
                class="form-control"
                type="text"
                name="responsible"
                autocomplete="off"
                v-model="companyInfo.companyResponsible"
                />
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="responsible" />
                  </div>
                </div>
            </div> 
          </div>         
          <div class="row" v-for="(item, index) in companyInfo.companyAddresses" :key="index">
            <div class="col-md-12">
              <div class="card-title mt-3 mb-9">
              <h2 class="fw-bold fs-4">{{ t('address') }}</h2>
            </div>
          </div>
          <div class="col-md-4  mb-7">
                <label class="form-label fs-7">CEP</label>
                <Field
                class="form-control"
                type="text"
                :name="'adresses['+index+']zipcode'"
                autocomplete="off"
                v-mask="'00000-000'"
                v-model="item.companyZipcode"
                />
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage :name="'adresses['+index+'].zipcode'" />
                  </div>
                </div>
            </div>
            <div class="col-md-4  mb-7">
              <Field 
                type="hidden" 
                class="multiselectHidden" 
                v-model="item.companyAddressId" :name="'adresses['+index+']id'"></Field>
                <label class="form-label fs-7">{{ t('addressLine1') }}</label>
                <Field
                class="form-control"
                type="text"
                :name="'adresses['+index+']address_line1'"
                autocomplete="off"
                v-model="item.companyAddressLine1"
                />               
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage  :name="'adresses['+index+'].address_line1'" />
                  </div>
                </div>
            </div>
            <div class="col-md-4  mb-7">
                <label class="form-label fs-7">{{ t('addressLine2') }}</label>
                <Field
                class="form-control"
                type="text"
                :name="'adresses['+index+']address_line2'"
                autocomplete="off"
                v-model="item.companyAddressLine2"
                />               
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage  :name="'adresses['+index+'].address_line2'" />
                  </div>
                </div>
            </div>
            <div class="col-md-4  mb-7">
                <label class="form-label fs-7">{{ t('number') }}</label>
                <Field
                class="form-control"
                type="text"
                :name="'adresses['+index+']number'"
                autocomplete="off"
                v-model="item.companyNumber"
                />
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage :name="'adresses['+index+'].number'" />
                  </div>
                </div>
            </div> 
            <div class="col-md-4  mb-7">
                <label class="form-label fs-7">{{ t('complement') }}</label>
                <Field
                class="form-control"
                type="text"
                :name="'adresses['+index+']complement'"
                autocomplete="off"
                v-model="item.companyComplement"
                />
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage :name="'adresses['+index+'].complement'" />
                  </div>
                </div>
            </div>                      
            <div class="col-md-4  mb-7">
                <label class="form-label fs-7">{{ t('city') }}</label>
                <Field
                class="form-control"
                type="text"
                :name="'adresses['+index+']city'"
                autocomplete="off"
                v-model="item.companyCity"
                />
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage :name="'adresses['+index+'].city'" />
                  </div>
                </div>
            </div>     
            <div class="col-md-4  mb-7">
                <label class="form-label fs-7">{{ t('state') }}</label>
                <Field
                class="form-control"
                type="text"
                :name="'adresses['+index+']state'"
                autocomplete="off"
                v-model="item.companyState"
                />
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage :name="'adresses['+index+'].state'" />
                  </div>
                </div>
              </div> 
            <div class="col-md-4  mb-7">
                <label class="form-label fs-7">{{ t('neighborhood') }}</label>
                <Field
                class="form-control"
                type="text"
                :name="'adresses['+index+']neighborhood'"
                autocomplete="off"
                v-model="item.companyNeighborhood"                
                />
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage :name="'adresses['+index+'].neighborhood'" />
                  </div>
                </div>
            </div>    
          </div>        
          <div class="row">
              <div class="col-md-3 ">
                <upload-file           
                v-if="uploadDataLoaded"
                :url="'v1/company/companies/photo/' + companyId.userCompany"
                :currentImage="currentImage"
                @remove-upload-file="removeUploadFile"
                ></upload-file>
                <h6 v-else>Carregando imagem...</h6>
              </div>
            </div>  
        </div>      
    </div>  
     <!--begin::Input group-->
     <div class="row mt-8">
            <!--begin::Col-->
            <div class="col-lg-8 d-flex justify-content-end flex-lg-grow-1">
              <button
              ref="submitButton"
              type="submit"
              class="btn btn-lg btn-success w-150px"
            >
              <span class="indicator-label">{{ t('save') }}</span>
              <span class="indicator-progress">
                {{ t('saving') }}...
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
  import { defineComponent, ref, onBeforeMount, computed} from "vue";
  import { ErrorMessage, Field, Form as VForm } from "vee-validate";
  import * as Yup from "yup";
  import Multiselect from "@vueform/multiselect";
  import { useCompanyStore , type Company} from "@/stores/company/company";
  import { useSegmentStore } from "@/stores/company/segment";
  import {useToast} from 'vue-toast-notification';
  import 'vue-toast-notification/dist/theme-sugar.css';
  import uploadFile from '@/components/upload/Upload.vue';
  import { useRouter } from "vue-router";  
  import { useAuthStore } from "@/stores/auth";
  import Skeleton from "@/components/skeleton/SkeletonForm.vue";
  import { useI18n } from "vue-i18n";
  import { useCountryStore } from "@/stores/country";

  export default defineComponent({
    name: "company-edit",   
    props:{

    },
    components:{
      Field,
      VForm,
      ErrorMessage,
      Multiselect,
      uploadFile,
      Skeleton
    },
    setup() {
      const { t } = useI18n();
      const skeletonLoading = ref(true);
      const router = useRouter();
      const authStore = useAuthStore();
      const segmentStore = useSegmentStore();
      const companyStore = useCompanyStore();
      const countryStore = useCountryStore();
      const companyId = authStore.getUserInfo();
      const uploadDataLoaded = ref(false);
      const currentImage = ref("");

      const removeUploadFile = (e) => {
        if(e){
          companyStore.removeImageCompany(companyId.userCompany);
          toast.success(
            t('imageDeletedSuccessfully'),
            {
              duration:2000,
              position:"top-right",
              pauseOnHover:true
            }
          );
        }          
      }

      const companyInfo = ref<Company>({
        voucherId:"",
        companyId: "",
        companyBusinessName: "",
        companyResponsible:"",
        companyEmail:"",
        companyCnpj:"",
        companyPhone:"",
        companyCountry: {
          countryId: "",
          countryName: "",
          countryCode: "",
          countryFlag: ""
        },
        companyImage:"",
        companyAddresses:[{   
          companyAddressId:"",
          companyAddressLine1:"",
          companyAddressLine2:"",
          companyNeighborhood:"",
          companyNumber:"",
          companyComplement:"",
          companyState:"",
          companyCity:"",
          companyZipcode:"",
        }], 
        companySegments:[{
          segmentName:"",
          value:""
        }],
        companyVouchers: [
          {
            voucherId: "",
            voucherTitle: "",
            voucherDescription: "",
            voucherCreatedAt: "",
            _totalGuides: "",
            _totalUsedVouchers: "",
            _totalVoucherPurchased: ""
          }
        ],
      });

      onBeforeMount(async () => {        
        try {
          /* Begin Load Company */
          const {company} = await companyStore.getCompanyById(companyId.userCompany);
           companyInfo.value = company;
          if(companyInfo.value.companyImage)
            currentImage.value = companyInfo.value.companyImage;
          /* End Load Company */

          /* Begin Load Segment */
          const {data} = await segmentStore.segments();

          uploadDataLoaded.value = true;

          const segmentIds = companyInfo.value.companySegments.map(function (obj) {return obj.value });          

          settMultiselect(segmentIds);

          optionsSegments.value.options = data;
          optionsSegments.value.loading = false;
          optionsSegments.value.initialValues = segmentIds;   
          /* Begin Load Segment */

          /* Begin Load Countries */
          const { data: countries } = await countryStore.getAllCountries();

          optionsCountries.value.options = countries.map(country => ({ 
            value: country.countryId, 
            label: country.countryName,
            flag: country.countryFlag
          }));

          const companyCountryId = companyInfo.value.companyCountry.countryId;

          optionsCountries.value.loading = false;
          optionsCountries.value.value = companyCountryId;
          countryIdHidden.value = companyCountryId;
          setCountryIdMultiselect(companyCountryId);
          /* End Load Countries */
          
          skeletonLoading.value=false;

        }catch(e:any){
          if(e.status == 404) {
            router.push({ name: '404'});
          }
        }
      });

      /* Begin Init Multiselect Segment */      
      const listSegments = ref();   
      const optionsSegments = ref({
        mode: "tags",        
        loading:true,
        options:null,
        searchable: true,
        createTag: false,
        initialValues:[""]
      });        
      /* End Multiselect Segment */

      /* Init Multiselect Countries */
      const optionsCountries = ref({
        mode: "single",
        loading: true,
        options: null,
        searchable: true,
        createTag: false,
        value: ""
      });
      /* End Multiselect Countries */  
      
      const toast = useToast();
      const submitButton = ref<HTMLButtonElement | null>(null);
      const segmentHidden = ref();
      
      const settMultiselect = (e)=>{
        let el = document.querySelector('.multiselectHidden');

        if (el)
            el.removeAttribute('value');

        if(e.length > 0)
          segmentHidden.value = e;
      };

      const countryIdHidden = ref();

      const setCountryIdMultiselect = (e) => {
        if(e != null) 
          countryIdHidden.value = e;
        else
          countryIdHidden.value = undefined;
      }

      /* Begin validate form */
      const update = computed(() => Yup.object().shape({
        business_name: Yup.string().required(t("customRequiredValidation", { field: t("businessName") })).label(t("businessName")),
        cnpj: Yup.string().nullable().label("CNPJ"),
        country_id: Yup.string().required(t("customRequiredValidation", { field: t("country") })).label(t("country")),
        company_email:Yup.string().min(4, t("minStringValidation", { field: t("companyEmail"), min: 4 })).required(t("customRequiredValidation", { field: t("companyEmail") })).email(t("customEmailValidation", { field: t("companyEmail") })).label(t("companyEmail")),
        phone1: Yup.string().required(t("customRequiredValidation", { field: t("phone") })).label(t("phone")),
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
      }));
      /* End validate form */

      /* Begin submit form */
        const onSubmitUpdate = async (values: any) => {   
        values = values;
        submitButton.value!.disabled = true;
        submitButton.value?.setAttribute("data-kt-indicator", "on");
        
        const data = await companyStore.updateCompany(companyId.userCompany, values);      
        const error = Object.values(companyStore.errors);

        if ((!error || error.length == 0) && data.company.companyId){
          toast.success(
            t('successfullySaved'),
            {
              duration:2000,
              position:"top-right",
              pauseOnHover:true
            }
          );
        } else {
          toast.error(          
            t('errorSaving') + error,
            {
              duration:6000,
              position:"top-right",
              pauseOnHover:true
            }
          );        
        }
        submitButton.value?.removeAttribute("data-kt-indicator");
        submitButton.value!.disabled = false;
      };
      /* End submit form */

      return {
        skeletonLoading,
        listSegments,
        update,
        onSubmitUpdate,
        submitButton,
        optionsSegments,
        settMultiselect,
        segmentHidden,
        companyInfo,
        companyId,
        currentImage,
        uploadDataLoaded,
        removeUploadFile,
        t,
        optionsCountries,
        countryIdHidden,
        setCountryIdMultiselect
      };
    }
  }); 
  </script>

  <style scoped>
    .character-label-icon {
      margin-right: .5rem;
    }
  </style>