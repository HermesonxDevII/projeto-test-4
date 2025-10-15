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
                  <h2 class="fw-bold">{{ t(`${$route.meta.pageTitle}`) }}</h2>
                </div>
              </div>          
              <div class="row">
                <div class="col-12 col-md-6 mb-7">
                    <label class="form-label fs-7">{{ t('name') }}</label>
                    <Field
                    class="form-control"
                    type="text"
                    name="name"
                    autocomplete="off"
                    v-model="userInfo.userName"
                    />
                    <div class="fv-plugins-message-container">
                      <div class="fv-help-block">
                        <ErrorMessage name="name" />
                      </div>
                    </div>
                </div>
                <div class="col-12 col-md-6 mb-7">
                    <label class="form-label fs-7">{{ t('username') }}</label>
                    <Field
                    class="form-control"
                    type="text"
                    name="username"
                    autocomplete="off"
                    maxlength="30"
                    v-model="userInfo.userUserName"
                    />
                    <div class="fv-plugins-message-container">
                      <div class="fv-help-block">
                        <ErrorMessage name="username" />
                      </div>
                    </div>
                </div>
                <div class="col-12 col-md-6 mb-7">
                  <label class="form-label fs-7">{{ t('email') }}</label>
                  <Field
                  class="form-control"
                  type="text"
                  name="email"
                  autocomplete="off"
                  v-model="userInfo.userEmail"
                  />
                  <div class="fv-plugins-message-container">
                    <div class="fv-help-block">
                      <ErrorMessage name="email" />
                    </div>
                  </div>
              </div>           
              <div class=" col-12 col-md-6  mb-7">
                <div v-if="profileHidden != 2">
                  <label class="form-label fs-7">{{ t('profile') }}</label>
                  <Multiselect 
                    v-model="optionsRoles.value" 
                    v-bind="optionsRoles" 
                    @input="settMultiselect"
                  >
                  </Multiselect>  
                  <Field type="hidden" class="singleSelectHidden" v-model="profileHidden" name="role_id"></Field>

                  <div class="fv-plugins-message-container">
                    <div class="fv-help-block">
                      <ErrorMessage name="role_id" />
                    </div>
                  </div>
                </div>
              </div>

                <div class="col-md-4  mb-7" v-if="profileHidden == 3">
                  <label class="form-label fs-7">{{ t('company') }}</label>
                  <Multiselect 
                    name="company_id"
                    v-model="optionsCompanies.value" 
                    v-bind="optionsCompanies" 
                    @input="settCompanyMultiselect" >
                  </Multiselect>  <div class="fv-plugins-message-container">
                    <div class="fv-help-block">
                      <ErrorMessage name="company_id" />
                    </div>
                  </div>
                </div>
                <Field type="hidden" class="companyHidden" v-model="companyHidden" name="company_id"></Field>

              </div>

              <div class="row" v-show="profileHidden == 4">
                <div class="col-12 col-md-6 mb-7">
                  <label class="form-label fs-7">{{ t('country') }}</label>
                  <Multiselect 
                    v-model="optionsCountries.value" 
                    v-bind="optionsCountries" 
                    @input="setCountryIdMultiselect"
                    class="margin-bottom-small"
                  >
                    <template v-slot:singlelabel="{ value }">
                      <div class="multiselect-single-label">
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

                <div class="col-12 col-md-6 mb-7">
                  <label class="form-label fs-7">{{ t('phone') }}</label>
                  <div class="input-group mb-5">
                    <span class="input-group-text d-flex justify-content-center align-items-center min-w-45px p-0 bg-transparent">
                      <img :src="selectedCountryFlag" alt="Country Flag" class="character-label-icon" v-show="selectedCountryFlag">
                    </span>
                    <Field
                      class="form-control"
                      type="tel"
                      name="phone"
                      autocomplete="off"
                      v-model="partnerInfo.partnerPhone"
                    />
                  </div>
                  <div class="fv-plugins-message-container">
                    <div class="fv-help-block">
                      <ErrorMessage name="phone" />
                    </div>
                  </div>

                  <div class="col-12 col-md-4 mb-7">
                    <div class="form-check form-check-custom form-check-solid">
                      <input 
                        class="form-check-input" 
                        type="checkbox" 
                        id="is_whatsapp"
                        v-model="partnerInfo.partnerIsWhatsapp"
                      >
                      <label class="form-check-label" for="is_whatsapp">É whatsapp?</label>
                    </div>
                    <Field type="hidden" name="is_whatsapp" v-model="partnerInfo.partnerIsWhatsapp"></Field>
                  </div>
                </div> 
                
                <div class="row">
                  <div class="col-12 col-md-6 mb-7">
                      <label class="form-label fs-7">Facebook</label>
                      <Field
                      class="form-control"
                      type="text"
                      name="facebook"
                      placeholder="https://www.facebook.com/usuario.exemplo" 
                      autocomplete="off"
                      v-model="partnerInfo.partnerFacebook"
                      />
                      <div class="fv-plugins-message-container">
                        <div class="fv-help-block">
                          <ErrorMessage name="facebook" />
                        </div>
                      </div>
                  </div>
                  <div class="col-12 col-md-6 mb-7">
                      <label class="form-label fs-7">Twitter</label>
                      <Field
                      class="form-control"
                      type="text"
                      name="twitter"
                      placeholder="https://twitter.com/usuario_exemplo" 
                      autocomplete="off"
                      maxlength="30"
                      v-model="partnerInfo.partnerTwitter"
                      />
                      <div class="fv-plugins-message-container">
                        <div class="fv-help-block">
                          <ErrorMessage name="twitter" />
                        </div>
                      </div>
                  </div>
                </div>

                <div class="col-12 col-md-6 mb-7" v-if="showCpfCnpjFields">
                  <label class="form-label fs-7">CPF</label>
                  <Field
                    class="form-control"
                    type="text"
                    name="cpf"
                    autocomplete="off"
                    v-model="partnerInfo.partnerCpf"
                    v-mask-cpf
                  />
                  <div class="fv-plugins-message-container">
                    <div class="fv-help-block">
                      <ErrorMessage name="cpf" />
                    </div>
                  </div>
                </div>

                <div class="col-12 col-md-6 mb-7" v-if="showCpfCnpjFields">
                  <label class="form-label fs-7">CNPJ</label>
                  <Field
                    class="form-control"
                    type="text"
                    name="cnpj"
                    autocomplete="off"
                    v-model="partnerInfo.partnerCnpj"
                    v-mask-cnpj
                  />
                  <div class="fv-plugins-message-container">
                    <div class="fv-help-block">
                      <ErrorMessage name="cnpj" />
                    </div>
                  </div>
                </div>
              </div>

              <div class="row">

                <div class="col-12 col-md-6 mb-7">
                <label class="form-label fs-7">{{ t('password') }}</label>
                    <Field
                    class="form-control form-control-lg form-control-solid"
                    type="password"
                    placeholder=""
                    name="password"
                    autocomplete="off"
                    />
                    <div class="fv-plugins-message-container">
                    <div class="fv-help-block">
                        <ErrorMessage name="password" />
                    </div>
                    </div>
                </div>

                <div class="col-12 col-md-6 mb-7">
                    <label class="form-label fs-7">{{ t('confirmPassword') }}</label>
                    <Field
                        class="form-control form-control-lg form-control-solid"
                        type="password"
                        placeholder=""
                        name="password_confirmation"
                        autocomplete="off"
                        />
                        <div class="fv-plugins-message-container">
                        <div class="fv-help-block">
                            <ErrorMessage name="password_confirmation" />
                        </div>
                        </div>
                </div>
              </div>    
              <div class="col-md-12 mb-7" v-if="profileHidden === 4">
                  <label class="form-label fs-7">{{ t('about') }}</label>
                  <Field
                  rows="5"
                  as="textarea"
                  class="form-control"
                  name="about"
                  v-model="userInfo.userAbout"
                  autocomplete="off"
                  />
                  <div class="fv-plugins-message-container">
                    <div class="fv-help-block">
                      <ErrorMessage name="about" />
                    </div>
                  </div>
              </div>               
              <div class="row">
                <div class="col-md-2  text-center ">
                  <upload-file           
                    v-if="uploadDataLoaded"
                    :url="'v1/admin/users/upload/' + userId"
                    :label="t('photoProfile')"
                    :currentImage="currentImage"
                    @remove-upload-file="removeUploadFile"
                  ></upload-file>
                  <h6 v-else>Loading image...</h6>
                </div>
              </div>
              <div class="row" v-if="profileHidden == 4">
                <div class="col-12 mb-7">
                  <h2 class="fw-bold">{{ t('paymentData') }}</h2>
                </div>
                <div class="col-12 col-md-6 mb-7">
                  <label class="form-label fs-7">{{ t('bank') }}</label>
                  <Multiselect 
                    class="multiselect-bank"
                    v-model="partnerInfo.partnerBankCode"
                    v-bind="optionsBanks"
                    @input="settBankMultiselect"
                  >
                  </Multiselect>  
                  <!-- <Field type="hidden" class="bankHidden" v-model="bankHidden" name="bank_code"></Field> -->

                  <div class="fv-plugins-message-container">
                    <div class="fv-help-block">
                      <ErrorMessage name="bank_code" />
                    </div>
                  </div>
                </div>
                <div class="col-12 col-md-6 mb-7" v-show="partnerInfo.partnerBankCode == '0'">
                  <label class="form-label fs-7">{{ t('bankCode') }}</label>
                  <Field
                    class="form-control bankCode"
                    type="text"
                    name="bank_code"
                    maxlength="4"
                    autocomplete="off"
                    v-model="bankCode"
                  />

                  <div class="fv-plugins-message-container">
                    <div class="fv-help-block">
                      <ErrorMessage name="bank_code" />
                    </div>
                  </div>
                </div>
                <div class="col-12 col-md-6 mb-7" v-show="partnerInfo.partnerBankCode == '0'">
                  <label class="form-label fs-7">{{ t('bankName') }}</label>
                  <Field
                    class="form-control bankName"
                    type="text"
                    name="bank_name"
                    autocomplete="off"
                    v-model="partnerInfo.partnerBankName"
                  />
                  <div class="fv-plugins-message-container">
                    <div class="fv-help-block">
                      <ErrorMessage name="bank_name" />
                    </div>
                  </div>
                </div>
                <div class="col-12 col-md-6 mb-7">
                  <label class="form-label fs-7">{{ t('bankBranch') }}</label>
                  <Field
                    class="form-control"
                    type="text"
                    name="bank_branch"
                    maxlength="4"
                    autocomplete="off"
                    v-model="partnerInfo.partnerBankBranch"
                  />
                  <div class="fv-plugins-message-container">
                    <div class="fv-help-block">
                      <ErrorMessage name="bank_branch" />
                    </div>
                  </div>
                </div>
                <div class="col-12 col-md-6 mb-7">
                  <label class="form-label fs-7">{{ t('bankAccount') }}</label>
                  <Field
                    class="form-control"
                    type="text"
                    name="bank_account"
                    maxlength="255"
                    autocomplete="off"
                    v-model="partnerInfo.partnerBankAccount"
                  />
                  <div class="fv-plugins-message-container">
                    <div class="fv-help-block">
                      <ErrorMessage name="bank_account" />
                    </div>
                  </div>
                </div>
                <div class="col-12 col-md-6 mb-7">
                  <label class="form-label fs-7">{{ t('pixKey') }}</label>
                  <Field
                    class="form-control"
                    type="text"
                    name="pix_key"
                    maxlength="50"
                    autocomplete="off"
                    v-model="partnerInfo.partnerPixKey"
                  />
                  <div class="fv-plugins-message-container">
                    <div class="fv-help-block">
                      <ErrorMessage name="pix_key" />
                    </div>
                  </div>
                </div>
                <div class="col-12 col-md-4 mb-7">
                  <div class="form-check form-check-custom form-check-solid">
                    <input 
                      class="form-check-input" 
                      type="checkbox" 
                      id="splitStripeCheck"
                      :checked="partnerInfo.partnerSplitStripe"
                      @change="() => partnerInfo.partnerSplitStripe = !partnerInfo.partnerSplitStripe"
                    >
                    <label class="form-check-label" for="splitStripeCheck">Split Stripe</label>
                  </div>
                  <Field type="hidden" name="split_stripe" v-model="partnerInfo.partnerSplitStripe"></Field>
                </div>
                <div class="col-12 col-md-4 mb-7" v-if="partnerInfo.partnerSplitStripe">
                  <label class="form-label fs-7">{{ t('commissionPercentage') }}</label>
                  <div class="input-group mb-5">
                    <Field
                      class="form-control"
                      type="number"
                      name="commission_percentage"
                      min="0"
                      max="100"
                      autocomplete="off"
                      v-model="partnerInfo.partnerCommissionPercentage"
                    />
                    <span class="input-group-text bg-white">%</span>
                  </div>
                  <div class="fv-plugins-message-container">
                    <div class="fv-help-block">
                      <ErrorMessage name="commission_percentage" />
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
                  <router-link to="/admin/users" class="btn btn-secondary w-150px me-5">{{ t('cancel') }}</router-link>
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
      import { useUserStore , type User} from "@/stores/admin/user";
      import { useRoleStore } from "@/stores/admin/role";
      import { useCompanyStore} from "@/stores/admin/company";
      import {useToast} from 'vue-toast-notification';
      import 'vue-toast-notification/dist/theme-sugar.css';
      import uploadFile from '@/components/upload/Upload.vue';
      import { useRoute } from "vue-router";  
      import Skeleton from "@/components/skeleton/SkeletonForm.vue";
      import { banks } from "@/core/data/banks";
      import { useI18n } from "vue-i18n";
      import { useCountryStore } from "@/stores/country";

      interface Partner {
        partnerBankAccount: string;
        partnerBankBranch: string;
        partnerBankCode?: string;
        partnerBankName?: string;
        partnerPixKey: string;
        partnerSplitStripe: boolean;
        partnerCommissionPercentage?: string;
        partnerCountry: {
          countryId: string;
          countryName: string;
          countryCode: string;
          countryFlag: string;
        };
        partnerCpf?: string;
        partnerCnpj?: string;
        partnerPhone?: string;
        partnerFacebook?: string;
        partnerTwitter?: string;
        partnerIsWhatsapp?: boolean;
      };
    
      export default defineComponent({
        name: "user-edit",   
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
          const route = useRoute();          
          const roleStore = useRoleStore();
          const userStore = useUserStore();
          const countryStore = useCountryStore();
          const userId = route.params.userId;
          const uploadDataLoaded = ref(false);
          const currentImage = ref("");

          const companyStore  = useCompanyStore();
          const companies     = ref();

          const banksList = ref();
          const bankCode = ref('');

          const removeUploadFile = (e) => {
            if(e){
                userStore.removeAvatarUser(userId);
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
    
          const partnerInfo = ref<Partner>({
            partnerBankAccount: "",
            partnerBankBranch: "",
            partnerBankCode: "",
            partnerBankName: "",
            partnerPixKey: "",
            partnerSplitStripe: false,
            partnerCommissionPercentage: "",
            partnerCountry: {
              countryId: "",
              countryName: "",
              countryCode: "",
              countryFlag: ""
            },
            partnerCpf: "",
            partnerCnpj: "",
            partnerPhone: "",
            partnerFacebook: "",
            partnerTwitter: "",
            partnerIsWhatsapp: false,
          });
    
          const userInfo = ref<User>({
            userId:"",
            userName: "",
            userAbout: "",
            userEmail: "",
            userUserName:"",
            userPhotoProfile:"",
            _userRole:"",
            userRoleId:""
          });
    
          onBeforeMount(async () => {        
            try {
              /* Begin Load User */
              const {user} = await userStore.getUserById(userId);
              userInfo.value = user;
              if(userInfo.value.userPhotoProfile)
                currentImage.value = userInfo.value.userPhotoProfile;
              /* End Load User */
    
              /* Begin Load Roles */
              const allRoles = await roleStore.getAllRoles();       
              const roleId = userInfo.value.userRoleId;      
              const companyId = userInfo.value.companyId;
              
              uploadDataLoaded.value = true;

              roles.value = allRoles.data.map(s=>({value:s.roleId, label:s.roleName}));
              optionsRoles.value.options = roles.value.filter(role => role.value != 2);
              optionsRoles.value.value = roleId;
              settMultiselect(roleId);

               /* Begin Load Companies */
              const allCompanies = await companyStore.getAllCompanies();
              companies.value = allCompanies.data.map(s=>({value:s.companyId, label:s.companyBusinessName}));
              optionsCompanies.value.options = companies.value;
              optionsCompanies.value.value = `${companyId}`;
              settCompanyMultiselect(companyId);
              /* End Load Companies */

              /* Begin Load Banks */
              banksList.value = banks.map(b => ({ value: b.code, label: `${b.code} - ${b.fullName}` }));
              banksList.value.push({ value: '0', label: `Outro` });
              optionsBanks.value.options = banksList.value;

              if (user.partnerInfo) {
                partnerInfo.value = user.partnerInfo[0];
                
                if (partnerInfo.value.partnerBankCode != '' 
                && banksList.value.find(bank => bank.value == partnerInfo.value.partnerBankCode) == undefined) {
                  bankCode.value = user.partnerInfo[0]?.partnerBankCode || '';
                  partnerInfo.value.partnerBankCode = '0';
                }
              }
              /* End Load Banks */

              /* Begin Load Countries */
              const { data: countries } = await countryStore.getAllCountries();

              optionsCountries.value.options = countries.map(country => ({ 
                value: country.countryId, 
                label: country.countryName,
                flag: country.countryFlag
              }));

              optionsCountries.value.loading = false;

              if (user.partnerInfo) {
                const partnerCountryId = partnerInfo.value.partnerCountry.countryId;

                optionsCountries.value.value = partnerCountryId;
                countryIdHidden.value = partnerCountryId;
                showCpfCnpjFields.value = partnerCountryId == '31';

                if (partnerCountryId != '31') {
                  partnerInfo.value.partnerCpf = '';
                }

                setCountryIdMultiselect(partnerCountryId);
              }
              /* End Load Countries */

              /* Begin Load Segment */              
              skeletonLoading.value=false;
            }finally{}
          });   
  
          /* Begin Multiselect Roles*/  
            const optionsRoles = ref({
            mode: "single",
            value: "",
            options: ["Loading..."],
            searchable: true,
            createTag: false,
            });

             /* Begin Multiselect Companies*/  
            const optionsCompanies = ref({
              mode: "single",
              value:"",       
              options: ["Loading..."],
              searchable: true,
              createTag: false              
            });
            /* End Multiselect Companies*/  

            /* Begin Multiselect Banks*/
            const optionsBanks = ref({
              mode: "single",
              value: [],
              options: ["Loading..."],
              searchable: true,
              createTag: false,
            }); 
            /* End Multiselect Banks*/  

            /* Init Multiselect Countries */
            const optionsCountries = ref({
              mode: "single",
              loading: true,
              options: ["Loading..."],
              searchable: true,
              createTag: false,
              value: ""
            });
            /* End Multiselect Countries */

        const roles = ref();   
          /* End Multiselect Segment */  
          
          const toast = useToast();
          const submitButton = ref<HTMLButtonElement | null>(null);
          const profileHidden = ref();
        
          const settMultiselect = (e)=>{
            profileHidden.value = e;
            if(e == 3) {
              companyHidden.value = "";
            } else {
              companyHidden.value = "null";
              optionsCompanies.value.value = ""
            }
          };

          const companyHidden = ref();  

          const settCompanyMultiselect = (e)=>{
            let el = document.querySelector('.companyHidden');

            if (el)
            companyHidden.value = "";

            if(e && e.length > 0)
            companyHidden.value = e;
          };
        
          const settBankMultiselect = (e)=>{
            let el = document.querySelector('.bankCode');
    
            if (el) {
              bankCode.value = "";
              partnerInfo.value.partnerBankName = "";
            }

            if (!e || e == '0') { return; }

            bankCode.value = `${e}`;
          };

          const countryIdHidden = ref();
          const showCpfCnpjFields = ref(false);
          const selectedCountry = ref();
          const selectedCountryFlag = ref();

          const setCountryIdMultiselect = (e) => {
            if(e != null) {
              countryIdHidden.value = e;
              showCpfCnpjFields.value = countryIdHidden.value == 31;
              selectedCountry.value = optionsCountries.value.options.find(country => country['value'] == e);
              selectedCountryFlag.value = selectedCountry.value.flag;
              return;
            }

            countryIdHidden.value = undefined;
          }
    
          /* Begin validate form */
          const update = computed(() => Yup.object().shape({
            name: Yup.string().required(t("customRequiredValidation", { field: t("name") })).label(t("name")),
            username: Yup.string().max(30, t("maxStringValidation", { field: t("username"), max: 30 })).required(t("customRequiredValidation", { field: t("username") })).label(t("username")),
            email: Yup.string().min(4, t("minStringValidation", { field: t("email"), min: 4 })).required(t("customRequiredValidation", { field: t("email") })).email(t("customEmailValidation", { field: t("email") })).label(t("email")),
            role_id:Yup.number().nullable().label(t("profile")),
            company_id: Yup.string().required(t("customRequiredValidation", { field: t("company") })).label(t("company")),
            country_id: Yup.string().label(t("country")).when("role_id", {
              is: 4,
              then: Yup.string().required(t("customRequiredValidation", { field: t("country") }))
            }),
            phone: Yup.string().nullable().label(t("phone")),
            cpf: Yup.string().nullable().label("CPF"),
            cnpj: Yup.string().nullable().label("CNPJ"),
            password: Yup.string().nullable().label(t("password")),
            password_confirmation: Yup.string().when('password', {
                is: password => password != null,
                then: Yup
                    .string()
                    .required(t("customRequiredValidation", { field: t("confirmPassword") }))
                    .oneOf([Yup.ref("password"), null], t("passwordsMustMatchValidation"))
                    .label(t("confirmPassword")),
                }),
            commission_percentage: Yup.number().nullable().min(0, t("minNumberValidation", { field: t("commissionPercentage"), min: 0 })).max(100, t("maxNumberValidation", { field: t("commissionPercentage"), max: 100 })).label(t("commissionPercentage"))
          }));


          /* End validate form */
    
          /* Begin submit form */
            const onSubmitUpdate = async (values: any) => {   
            submitButton.value!.disabled = true;
            submitButton.value?.setAttribute("data-kt-indicator", "on");
            
            const data = await userStore.updateUser(userId, values);      
            const error = Object.values(userStore.errors);
    
            if ((!error || error.length == 0) && data.user.userId){
              toast.success(
                t("successfullySaved"),
                {
                  duration:2000,
                  position:"top-right",
                  pauseOnHover:true
                }
              );
            } else {
              toast.error(          
                t("errorUpdating") + error,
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
            update,
            onSubmitUpdate,
            submitButton,
            optionsRoles,
            optionsCompanies,
            settMultiselect,
            profileHidden,
            userInfo,
            userId,
            currentImage,
            uploadDataLoaded,
            removeUploadFile,
            settCompanyMultiselect,
            companyHidden,
            optionsBanks,
            settBankMultiselect,
            partnerInfo,
            bankCode,
            t,
            optionsCountries,
            countryIdHidden,
            showCpfCnpjFields,
            setCountryIdMultiselect,
            selectedCountryFlag
          };
        }
      }); 
      </script>