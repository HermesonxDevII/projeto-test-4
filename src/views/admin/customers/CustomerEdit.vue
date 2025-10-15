<template>
    <Skeleton :loading="skeletonLoading" :count="2"></Skeleton>
      <!--begin::Form-->
      <VForm
              class="form fv-plugins-bootstrap5 fv-plugins-framework"
              novalidate
              @submit="onSubmitUpdate"
              :validation-schema="update"
              v-if="!skeletonLoading"
            >
        <div class="card">
          <div class="card-body">           
              <div class="card-header ps-0 border-bottom-0 mb-6">
                <div class="card-title">
                  <h2 class="fw-bold">{{ t(`${$route.meta.pageTitle}`) }}</h2>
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
                    v-model="customerInfo.customerName"
                    />
                    <div class="fv-plugins-message-container">
                      <div class="fv-help-block">
                        <ErrorMessage name="name" />
                      </div>
                    </div>
                </div>
                <div class="col-md-3 mb-7">
                    <label class="form-label fs-7">{{ t('country') }}</label>
                    <Multiselect 
                      v-model="optionsCountries.value" 
                      v-bind="optionsCountries" 
                      @input="setCountryIdMultiselect"
                      class="margin-bottom-small"
                    >
                      <template v-slot:singlelabel="{ value }">
                        <div class="multiselect-single-label">
                          <img class="character-label-icon" :src="value.flag" />
                          <span class="country-selected-text">{{ value.label }}</span>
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
                <div class="col-md-3 mb-7" v-show="showCpfField">
                    <label class="form-label fs-7">CPF</label>
                    <Field
                    class="form-control"
                    type="text"
                    name="cpf"
                    autocomplete="off"
                    v-mask-cpf
                    v-model="customerInfo.customerCpf"
                    />
                    <div class="fv-plugins-message-container">
                      <div class="fv-help-block">
                        <ErrorMessage name="cpf" />
                      </div>
                    </div>
                </div>
                <div class="col-md-3 mb-7">
                    <label class="form-label fs-7">{{ t('phone') }}</label>
                    <Field
                    class="form-control"
                    type="text"
                    name="phone"
                    autocomplete="off"
                    v-mask-phone.br
                    v-model="customerInfo.customerPhone"
                    />
                    <div class="fv-plugins-message-container">
                      <div class="fv-help-block">
                        <ErrorMessage name="phone" />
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
                    v-model="customerInfo.customerEmail"
                    />
                    <div class="fv-plugins-message-container">
                      <div class="fv-help-block">
                        <ErrorMessage name="email" />
                      </div>
                    </div>
                </div> 
              </div>
              <div class="row">
                <div class="col-md-3 ">
                  <upload-file           
                  v-if="uploadDataLoaded"
                  :url="'v1/admin/users/upload/' + userId"
                  :currentImage="currentImage"
                  @remove-upload-file="removeUploadFile"
                  ></upload-file>
                  <h6 v-else>Loading image...</h6>
                </div>
              </div>
              <div class="row">
                <div class="col-12 mb-7">
                  <h2 class="fw-bold">{{ t('address') }}</h2>
                </div>
                <div class="col-12 col-md-4 mb-7">
                  <label class="form-label fs-7">{{ t('address') }}</label>
                  <Field
                    class="form-control"
                    type="text"
                    name="address"
                    autocomplete="off"
                    v-model="customerInfo.customerAddress"
                  />
                  <div class="fv-plugins-message-container">
                    <div class="fv-help-block">
                      <ErrorMessage name="address" />
                    </div>
                  </div>
                </div>
                <div class="col-12 col-md-4 mb-7">
                  <label class="form-label fs-7">{{ t('neighborhood') }}</label>
                  <Field
                    class="form-control"
                    type="text"
                    name="neighborhood"
                    autocomplete="off"
                    v-model="customerInfo.customerNeighborhood"
                  />
                  <div class="fv-plugins-message-container">
                    <div class="fv-help-block">
                      <ErrorMessage name="neighborhood" />
                    </div>
                  </div>
                </div> 
                <div class="col-12 col-md-4 mb-7">
                  <label class="form-label fs-7">{{ t('number') }}</label>
                  <Field
                    class="form-control"
                    type="text"
                    name="number"
                    autocomplete="off"
                    v-model="customerInfo.customerNumber"
                  />
                  <div class="fv-plugins-message-container">
                    <div class="fv-help-block">
                      <ErrorMessage name="number" />
                    </div>
                  </div>
                </div> 
                <div class="col-12 col-md-4 mb-7">
                  <label class="form-label fs-7">{{ t('zipcode') }}</label>
                  <Field
                    class="form-control"
                    type="text"
                    name="zipcode"
                    autocomplete="off"
                    v-model="customerInfo.customerZipcode"
                    v-mask="'00000-000'"
                  />
                  <div class="fv-plugins-message-container">
                    <div class="fv-help-block">
                      <ErrorMessage name="zipcode" />
                    </div>
                  </div>
                </div>
                <div class="col-12 col-md-4 mb-7">
                  <label class="form-label fs-7">{{ t('complement') }}</label>
                  <Field
                    class="form-control"
                    type="text"
                    name="complement"
                    autocomplete="off"
                    v-model="customerInfo.customerComplement"
                  />
                  <div class="fv-plugins-message-container">
                    <div class="fv-help-block">
                      <ErrorMessage name="complement" />
                    </div>
                  </div>
                </div>
                <div class="col-12 col-md-4 mb-7">
                  <label class="form-label fs-7">{{ t('state') }}</label>
                  <Field
                    class="form-control"
                    type="text"
                    name="state"
                    autocomplete="off"
                    v-model="customerInfo.customerState"
                  />
                  <div class="fv-plugins-message-container">
                    <div class="fv-help-block">
                      <ErrorMessage name="state" />
                    </div>
                  </div>
                </div>
                <div class="col-12 col-md-4 mb-7">
                  <label class="form-label fs-7">{{ t('city') }}</label>
                  <Field
                    class="form-control"
                    type="text"
                    name="city"
                    autocomplete="off"
                    v-model="customerInfo.customerCity"
                  />
                  <div class="fv-plugins-message-container">
                    <div class="fv-help-block">
                      <ErrorMessage name="city" />
                    </div>
                  </div>
                </div>
              </div>
            </div>      
        </div>  
         <!--begin::Input group-->
         <div class="row mt-8">
                <!--begin::Col-->
                <div class="col-lg-8 d-flex justify-content-end flex-lg-grow-1">
                  <router-link to="/admin/customers" class="btn btn-secondary w-150px me-5">{{ t('cancel') }}</router-link>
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
      import { useCustomerStore , type Customer} from "@/stores/admin/customer";
      import { useUserStore } from "@/stores/admin/user";
      import {useToast} from 'vue-toast-notification';
      import 'vue-toast-notification/dist/theme-sugar.css';
      import uploadFile from '@/components/upload/Upload.vue';
      import { useRoute } from "vue-router";  
      import Skeleton from "@/components/skeleton/SkeletonForm.vue";
      import { useI18n } from "vue-i18n";
      import Multiselect from "@vueform/multiselect";
      import { useCountryStore } from "@/stores/country";

      export default defineComponent({
        name: "customer-edit",   
        props:{
    
        },
        components:{
          Field,
          VForm,
          ErrorMessage,
          uploadFile,
          Skeleton,
          Multiselect
        },
        setup() {
          const { t } = useI18n();
          const skeletonLoading = ref(true);
          const route = useRoute();
          const customerStore = useCustomerStore();
          const userStore = useUserStore();
          const countryStore = useCountryStore();
          const customerId = route.params.customerId;
          const uploadDataLoaded = ref(false);
          const currentImage = ref("");
          const userId = ref();
    
          const removeUploadFile = (e) => {
            if(e){
                userStore.removeAvatarUser(userId.value);
                toast.success(
                'Image deleted successfully',
                {
                  duration:2000,
                  position:"top-right",
                  pauseOnHover:true
                }
              );
            }          
          }
    
          const customerInfo = ref<Customer>({
            customerId:"",
            customerName: "",
            customerEmail: "",
            customerAvatar:"",
            customerCountry: {
              countryId: "",
              countryName: "",
              countryCode: "",
              countryFlag: "",
            },
            customerCpf:"",
            customerPhone:"",
            customerAddress: "",
            customerNeighborhood: "",
            customerNumber: "",
            customerComplement: "",
            customerState: "",
            customerCity: "",
            customerZipcode: "",
            User: 
                {
                id:"",
                image:""
                }
            
          });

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

          const countryIdHidden = ref();
          const showCpfField = ref(false);

          const setCountryIdMultiselect = (e) => {
            if(e != null) {
              countryIdHidden.value = e;
              showCpfField.value = countryIdHidden.value == 31;
              return;
            }

            countryIdHidden.value = undefined;
          }
    
          onBeforeMount(async () => {        
            try {
              /* Begin Load Customer */
              const {customer} = await customerStore.getCustomerById(customerId);
              customerInfo.value = customer;
              userId.value = customerInfo.value.User.id;
              customerInfo.value.customerCpf = customerInfo.value.customerCountry.countryId == '31'
                ? customerInfo.value.customerCpf : "";

              if(customerInfo.value.User.image)
                currentImage.value = customerInfo.value.User.image;             
              /* End Load Customer */

              /* Begin Load Countries */
              const { data: countries } = await countryStore.getAllCountries();

              optionsCountries.value.options = countries.map(country => ({ 
                value: country.countryId, 
                label: country.countryName,
                flag: country.countryFlag
              }));

              const companyCountryId = customerInfo.value.customerCountry.countryId;

              optionsCountries.value.loading = false;
              optionsCountries.value.value = companyCountryId;
              countryIdHidden.value = companyCountryId;
              showCpfField.value = companyCountryId == '31';
              setCountryIdMultiselect(companyCountryId);
              /* End Load Countries */

              uploadDataLoaded.value = true;              
              skeletonLoading.value=false;    
            }finally{}
          });
          
          const toast = useToast();
          const submitButton = ref<HTMLButtonElement | null>(null);
    
          /* Begin validate form */
          const update = computed(() => Yup.object().shape({
            name: Yup.string().required(t("customRequiredValidation", { field: t("name") })).label(t("name")),
            country_id: Yup.string().required(t("customRequiredValidation", { field: t("country") })).label(t("country")),
            cpf: Yup.string().when('country_id', {
              is: country_id => country_id == 31,
              then: Yup.string().required(t("requiredValidation")).label("CPF"),
            }),
            phone: Yup.string().required(t("customRequiredValidation", { field: t("phone") })).label(t("phone")),
            email: Yup.string().required(t("customRequiredValidation", { field: t("email") })).email(t("customEmailValidation", { field: t("email") })).label(t("email")),
          }));
          /* End validate form */
    
          /* Begin submit form */
            const onSubmitUpdate = async (values: any) => {   
            submitButton.value!.disabled = true;
            submitButton.value?.setAttribute("data-kt-indicator", "on");
            
            const data = await customerStore.updateCustomer(customerId, values);      
            const error = Object.values(customerStore.errors);
    
            if ((!error || error.length == 0) && data.customer.customerId){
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
                t('errorUpdating') + error,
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
            userId,
            skeletonLoading,
            update,
            onSubmitUpdate,
            submitButton,
            customerInfo,
            customerId,
            currentImage,
            uploadDataLoaded,
            removeUploadFile,
            t,
            optionsCountries,
            countryIdHidden,
            setCountryIdMultiselect,
            showCpfField
          };
        }
      }); 
      </script>

      <style scoped>
        .character-label-icon {
          margin-right: .5rem;
        }
      </style>