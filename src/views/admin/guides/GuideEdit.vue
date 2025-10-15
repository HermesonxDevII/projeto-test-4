<template>
  <Skeleton :loading="skeletonLoading" :count="3"></Skeleton>
    <!--begin::Form-->
    <VForm
            v-if="!skeletonLoading"
            class="form fv-plugins-bootstrap5 fv-plugins-framework"
            novalidate
            @submit="onSubmitCreate"
            :validation-schema="create"
          >
      <div class="card">
        <div class="card-body">           
            <div class="card-header ps-0 border-bottom-0 mb-6">
              <div class="card-title">
                <h2 class="fw-bold">{{ t(String($route.meta.pageTitle)) }}</h2>
              </div>
            </div>          
            <div class="row">
              <div class="col-md-7 mb-7">
                  <label class="form-label fs-7">{{ t('guideTitle') }}</label>
                  <Field
                  class="form-control"
                  type="text"
                  name="title"
                  autocomplete="off"
                  v-model="guideInfo.guideTitle"
                  />
                  <div class="fv-plugins-message-container">
                    <div class="fv-help-block">
                      <ErrorMessage name="title" />
                    </div>
                  </div>
              </div>

              <div class="col-md-2 mb-7">
                <label class="form-label fs-7">{{ t('statusGuide') }}</label>
                <Multiselect 
                  v-model="optionsStatus.value" v-bind="optionsStatus" @input="settMultiselectStatus" >
                </Multiselect>

                <Field type="hidden" class="_statusGuideHidden" v-model="statusHidden" name="status"></Field>

                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="status" />
                  </div>
                </div>
              </div>

              <div class="col-md-3  mb-7">
                  <label class="form-label fs-7">{{ t('validity') }}</label>
                  <Multiselect 
                    v-model="optionsValidity.value" v-bind="optionsValidity" @input="settMultiselectValidity" >
                  </Multiselect>
  
                  <Field type="hidden" class="_validityHidden" v-model="validityHidden" name="validity"></Field>
  
                  <div class="fv-plugins-message-container">
                    <div class="fv-help-block">
                      <ErrorMessage name="validity" />
                    </div>
                  </div>
                </div>
              <!-- <div class="col-md-6 mb-7">
                  <label class="form-label fs-7">Guide url</label>
                  <Field
                  class="form-control"
                  type="text"
                  name="url"
                  autocomplete="off"
                  v-model="guideInfo.guideUrl"
                  />
                  <div class="fv-plugins-message-container">
                    <div class="fv-help-block">
                      <ErrorMessage name="url" />
                    </div>
                  </div>
              </div>  -->
              <div class="col-md-12 mb-7">
                  <label class="form-label fs-7">{{ t('description') }}</label>
                  <Field
                  rows="5"
                  as="textarea"
                  class="form-control"
                  name="description"
                  autocomplete="off"
                  v-model="guideInfo.guideDescription"
                  />
                  <div class="fv-plugins-message-container">
                    <div class="fv-help-block">
                      <ErrorMessage name="description" />
                    </div>
                  </div>
              </div> 
              <div class="col-md-6  mb-7">
                <label class="form-label fs-7">{{ t('categories') }}</label>
                <Multiselect 
                  v-model="optionsCategories.value" v-bind="optionsCategories" @input="settMultiselectCategory" >
                </Multiselect>

                <Field type="hidden" class="_categoryHidden" v-model="categoryHidden" name="categories"></Field>

                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="categories" />
                  </div>
                </div>
              </div>
              <div class="col-md-3 mb-7">
                <label class="form-label fs-7">{{ t('currency') }}</label>
                <Multiselect 
                  v-model="optionsCurrencies.value" v-bind="optionsCurrencies" @input="settMultiselectCurrency" >
                </Multiselect>

                <Field type="hidden" class="_currencyHidden" v-model="currencyHidden" name="currency_code"></Field>

                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="currency_code" />
                  </div>
                </div>
              </div>
              <div class="col-md-3 mb-7">
                  <label class="form-label fs-7">{{ t('price') }}</label>
                  <CurrencyInput v-model="inputPrice" :currency="currencyHidden"/>
                  <Field type="hidden" name="price" v-model="inputPrice"/>
                  <div class="fv-plugins-message-container">
                    <div class="fv-help-block">
                      <ErrorMessage name="price" />
                    </div>
                  </div>
              </div>
              <div class="col-md-6  mb-7">
                <label class="form-label fs-7">{{ t('partner') }}</label>
                <Multiselect 
                  v-model="optionsPartners.value" v-bind="optionsPartners" @input="settMultiselectPartner" >
                </Multiselect>

                <Field type="hidden" class="_partnerHidden" v-model="partnerHidden" name="partner_id"></Field>

                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="partner_id" />
                  </div>
                </div>
              </div>

              <Field type="hidden" class="_vouchersHidden" v-model="voucherHidden" name="vouchers"></Field>
              <div class="fv-plugins-message-container">
                    <div class="fv-help-block">
                      <ErrorMessage name="vouchers" v-slot="{ message }">
                        <div class="alert alert-danger d-flex align-items-center p-5 mt-10">
                          <div class="d-flex flex-column">
                            <span
                            >{{ message }}</span
                            >
                          </div>
                        </div>
                      </ErrorMessage>
                    </div>
                  </div>
            </div>    
            <div class="row mt-7">
              <div class="col-md-2 text-center">
                <upload-file     
                :label="`${t('guideThumbnail')} (200x200)`"
                field="thumb"
                :url="'v1/admin/guides/thumb/' + guideId"
                :currentImage="currentThumb"
                @remove-upload-file="removeUploadFile('thumb')"
                ></upload-file>
              </div>
              <div class="col-md-2 text-center">
                <upload-file     
                :label="`${t('guideCover')} (1000 x 400)`"
                field="image"
                :width="1000"
                :height="400"
                :url="'v1/admin/guides/photo/' + guideId"
                :currentImage="currentImage"
                @remove-upload-file="removeUploadFile('photo')"
                ></upload-file>
              </div>
              <div class="col-md-2 text-center" v-if="partnerHidden">
                <upload-file     
                  :label="`${t('guidePartnerCover')} (350 x 540)`"
                  field="partner_image"
                  :width="350"
                  :height="540"
                  :url="'v1/admin/guides/partner_image/' + guideId"
                  :currentImage="currentPartnerImage"
                  @remove-upload-file="removeUploadFile('partnerImage')"
                ></upload-file>
              </div>
            </div>
          </div> 
      </div>        
      <VouchersDatatable :selectedIdsCheckboxeDatatable="voucherHidden" @selected-vouchers="selectedVouchers" @on-page-change="pageChange"/>
       <!--begin::Input group-->
       <div class="row mt-8">
              <!--begin::Col-->
              <div class="col-lg-8 d-flex justify-content-end flex-lg-grow-1">
                <router-link to="/admin/guides" class="btn btn-secondary w-150px me-5">{{ t('cancel') }}</router-link>
                <button
                id="kt_sign_up_submit"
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
    import { defineComponent, ref, onBeforeMount, computed, watch } from "vue";
    import { ErrorMessage, Field, Form as VForm } from "vee-validate";
    import * as Yup from "yup";
    import Multiselect from "@vueform/multiselect";
    import { useGuideStore, type Guide } from "@/stores/admin/guide";
    import { useCategoryStore } from "@/stores/admin/category";
    import { usePartnerStore } from "@/stores/admin/partner";
    import {useToast} from 'vue-toast-notification';
    import 'vue-toast-notification/dist/theme-sugar.css';
    import { useRouter, useRoute } from "vue-router";
    import CurrencyInput from "@/components/inputs/CurrencyInput.vue";
    import VouchersDatatable from "@/components/admin/guides/VouchersDatatable.vue";
    import UploadFile from '@/components/upload/Upload.vue';
    import Skeleton from "@/components/skeleton/SkeletonForm.vue";
    import { useI18n } from "vue-i18n";
    import { useCurrencyStore } from "@/stores/admin/currency";

    export default defineComponent({
        name: "guide-edit",  
        components:{
            Field,
            VForm,
            ErrorMessage,
            Multiselect,
            VouchersDatatable,
            CurrencyInput,
            Skeleton,
            UploadFile
        },
        setup() {
            const { t, locale } = useI18n();
            const skeletonLoading = ref(true);
            const router = useRouter();    
            const route = useRoute();
            const guideId = route.params.guideId;
            const currentImage = ref("");
            const currentThumb = ref("");
            const currentPartnerImage = ref("");

            const removeUploadFile = async (e) => {
              if(e){
                await removeImage[e]();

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

            /* Stores */
            const guideStore = useGuideStore();
            const categoryStore = useCategoryStore();
            const partnerStore = usePartnerStore();
            const currencyStore = useCurrencyStore();

            const removeImage = {
              thumb: () => guideStore.removeThumbImageGuide(guideId),
              photo: () => guideStore.removeImageGuide(guideId),
              partnerImage: () => guideStore.removePartnerImageGuide(guideId)
            };

            const guideInfo = ref<Guide>({
              guideId: "",
              guideTitle: "",
              guideDescription: "",
              statusGuide: "",
              guideValidity: "",
              guidePartner:
                {
                  partnerId: "",
                  partnerUserId: "",
                  partnerName: ""
                }
             ,
             guideUrl: "",
              guidethumbImage: "",
              guideImage: "",
              guidePartnerImage: "",
              guidePrice: 0,
              guideVouchers: [
                {
                  voucherId: "",
                  voucherTitle: "",
                }
              ],
              guideCategories: [
                {
                  categoryId:"",
                  categoryName:""
                }
              ],
              guideCurrency: {
                currencyId: "",
                currencyName: "",
                currencyCode: ""
              }
            });

            /* Selects */
            const categoryHidden = ref();
            const partnerHidden = ref();
            const validityHidden = ref();
            const voucherHidden = ref();
            const currencyHidden = ref();
            const statusHidden = ref();
            const changedPage = ref(false);

            const inputPrice = ref();

            /* Init Multiselect Categories */  
            const optionsCategories = ref({
                mode: "tags",
                value: [""],
                options: ["Loading..."],
                searchable: true,
                createTag: false,
            });

            /* Init Multiselect Categories */  
            const optionsPartners = ref({
                mode: "single",
                value: {},
                options: ["Loading..."],
                searchable: true,
                createTag: false
            });

            /* Init Multiselect Currencies */  
            const optionsCurrencies = ref({
                mode: "single",
                value: {},
                options: ["Loading..."],
                searchable: true,
                createTag: false
            });

          /* Init options select status */  
            const optionsStatus = ref({
              mode: "single",
              value: [],
              options: [
                { value: "public", label: t("Público") },
                { value: "unlisted", label: t("Não listado") },
                { value: "inactive", label: t("Inativo") },
              ],
              searchable: false,
              createTag: false
            });

            onBeforeMount(async () => {        
                try {
                    const {guide} = await guideStore.getGuideById(guideId);
                    guideInfo.value = guide;       
                    
                    const statusMap = {
                      "Público": "public",
                      "Não listado": "unlisted",
                      "Inativo": "inactive"
                    };

                    const rawStatus = guideInfo.value.statusGuide ?? "";
                    const status = statusMap[rawStatus] || rawStatus.toLowerCase();

                    optionsStatus.value.value = status;
                    settMultiselectStatus(status);

                    if(guideInfo.value.guidethumbImage)
                      currentThumb.value = guideInfo.value.guidethumbImage;

                    if(guideInfo.value.guideImage)
                      currentImage.value = guideInfo.value.guideImage;
                  
                    if(guideInfo.value.guidePartnerImage)
                      currentPartnerImage.value = guideInfo.value.guidePartnerImage

                    //Load Validities
                    optionsValidity.value.value = guideInfo.value.guideValidity;

                    //Load Partners
                    const partnerData = await partnerStore.getAllPartners();
                    optionsPartners.value.options = partnerData.data.map(s=>({value:s.partnerId, label:s.partnerName}));
                    if(guideInfo.value.guidePartner != null) {
                      const partnerId = guideInfo.value.guidePartner.partnerId;
                      optionsPartners.value.value = partnerId;
                      settMultiselectPartner(partnerId);
                    }

                    settMultiselectValidity(guideInfo.value.guideValidity);                    

                    //Load input Price                   
                    inputPrice.value = guideInfo.value.guidePrice;
                    inputPrice.value = parseFloat(inputPrice.value);

                    skeletonLoading.value=false;

                    //Load Vouchers
                    const vouchersId = guideInfo.value.guideVouchers.map(function (obj) {return obj.id }); 
                    voucherHidden.value = vouchersId;
                    
                    //Load Categories
                    const categoryData = await categoryStore.categories();
                    const categoriesId = guideInfo.value.guideCategories.map(function (obj) {return obj.categoryId }); 
                    optionsCategories.value.options = categoryData.data.map(s=>({value:s.categoryId, label:s.categoryName}))
                    optionsCategories.value.value = categoriesId;
                    settMultiselectCategory(categoriesId);

                    //Load Currencies
                    const currencyData = await currencyStore.currencies();
                    optionsCurrencies.value.options = currencyData.data.map(s=>({value:s.currencyCode, label:s.currencyName}));

                    if(guideInfo.value.guideCurrency != null) {
                      const currencyCode = guideInfo.value.guideCurrency.currencyCode; 
                      optionsCurrencies.value.value = currencyCode;
                      settMultiselectCurrency(currencyCode);
                    }

                }finally{}
            });
            
            const settMultiselectStatus = (e) => {
              if (e != null) statusHidden.value = e;
              else statusHidden.value = undefined;
            }

            const pageChange = () => {
              changedPage.value = true;
            }

            const selectedVouchers = (e) => {              
              //if(!changedPage.value) {
                if(e && e.length > 0)
                  voucherHidden.value = e;
                else
                 voucherHidden.value = undefined;
              //}
              //changedPage.value = false;
            }

            const settMultiselectValidity = (e) => {              
              if(e!=null)
                validityHidden.value = e;
              else
                validityHidden.value=undefined
            }
            
            const settMultiselectPartner = (e) => {
              if(e!=null)
                partnerHidden.value = e;
              else
                partnerHidden.value=""
            }

            const settMultiselectCategory = (e) => {
              if(e && e.length > 0)
                categoryHidden.value = e;
              else
                categoryHidden.value=undefined
            }

            const settMultiselectCurrency = (e) => {
              if(e && e.length > 0) 
                currencyHidden.value = e;
              else
                currencyHidden.value = undefined
            }

            const toast = useToast();
            const submitButton = ref<HTMLButtonElement | null>(null);           

            /* Init Multiselect Validity */  
            const listValiditiesGuide = computed(() => [
                {
                    label: `1 ${t('month')}`,
                    value:1
                },
                {
                    label: `3 ${t('month', 3)}`,
                    value:3
                },
                {
                    label: `6 ${t('month', 6)}`,
                    value:6
                },
                {
                    label: `9 ${t('month', 9)}`,
                    value:9
                },
                {
                    label: `1 ${t('year')}`,
                    value:12
                }
            ]);

            const optionsValidity = ref({
                mode: "single",
                value: "",
                options: [{}],
                searchable: false,
                createTag: false
            });            

            optionsValidity.value.options = listValiditiesGuide.value;       
            
            watch(locale, () => {
              optionsValidity.value.options = listValiditiesGuide.value; 
            });

            const create = computed(() => Yup.object().shape({
              title: Yup.string().required(t("customRequiredValidation", { field: t("title") })).label(t("title")),
              //partner_id: Yup.string().required().label("Influencer"),
              validity: Yup.string().required(t("customRequiredValidation", { field: t("validity") })).label(t("validity")),
              status: Yup.string().required(t("customRequiredValidation", { field: t("statusGuide") })).label(t("statusGuide")),
              description: Yup.string().required(t("customRequiredValidation", { field: t("description") })).label(t("description")),
              currency_code: Yup.string().required(t("customRequiredValidation", { field: t("currency") })).label(t("currency")),
              price: Yup.mixed().required(t("customRequiredValidation", { field: t("price") })).label(t("price")),
              categories:Yup.array().required(t("customRequiredValidation", { field: t("categories") })).label(t("categories")),
              vouchers:Yup.array().required(t("customRequiredValidation", { field: t("voucher", 2) })).label(t("voucher", 2)),
            }));
        
            const onSubmitCreate = async (values: any) => {    
                submitButton.value!.disabled = true;
                submitButton.value?.setAttribute("data-kt-indicator", "on");
                values.vouchers = values.vouchers.map(v=>({voucher_id:v}));
                const data = await guideStore.updateGuide(guideId, values);      
                const error = Object.values(guideStore.errors);

                if ((!error || error.length == 0) && data.guide.guideId) {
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
                        duration:5000,
                        position:"top-right",
                        pauseOnHover:true
                    }
                    );        
                }
                submitButton.value?.removeAttribute("data-kt-indicator");
                submitButton.value!.disabled = false;
            };

            return{
                currentImage,
                currentThumb,
                currentPartnerImage,
                removeUploadFile,
                guideId,
                skeletonLoading,
                guideInfo,
                pageChange,
                selectedVouchers,
                settMultiselectValidity,
                settMultiselectPartner,
                settMultiselectCategory,
                settMultiselectCurrency,
                listValiditiesGuide,
                optionsValidity,
                optionsPartners,
                optionsCategories,
                optionsCurrencies,
                create,
                onSubmitCreate,
                submitButton,                
                voucherHidden,
                validityHidden,
                categoryHidden,
                partnerHidden,
                currencyHidden,
                inputPrice,
                statusHidden,
                optionsStatus,
                settMultiselectStatus,
                t
            }
        }
    });
</script>