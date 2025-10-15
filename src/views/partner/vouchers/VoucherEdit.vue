<template>
  <Skeleton :loading="skeletonLoading" :count="2"></Skeleton>
  <!--begin::Form-->
  <VForm
          class="form fv-plugins-bootstrap5 fv-plugins-framework"            
          @submit="onSubmitCreate"
          :validation-schema="create"
          v-if="!skeletonLoading"
        >
    <div class="card">
      <div class="card-body">           
          <div class="card-header ps-0 border-bottom-0 mb-6">
            <div class="card-title">
              <h2 class="fw-bold">{{ t(String($route.meta.pageTitle)) }}</h2>
            </div>
          </div>          
          <div class="row">
            <div class="col-md-8  mb-7">
                <label class="form-label fs-7">{{ t('company') }}</label>
                <Multiselect 
                  name="company_id"
                  v-model="optionsCompanies.initialValues" 
                  v-bind="optionsCompanies" 
                  @input="settMultiselect" >
                </Multiselect>

                <Field type="hidden" class="companyHidden" v-model="companyHidden" name="company_id"></Field>

                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="company_id" />
                  </div>
                </div>
              </div>
            <div class="col-md-12 mb-7">
                <label class="form-label fs-7">{{ t('voucherTitle') }}</label>
                <Field
                v-model="voucherInfo.voucherTitle"
                class="form-control"
                type="text"
                name="title"
                autocomplete="off"
                />
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="title" />
                  </div>
                </div>
            </div> 
            <div class="col-md-12 mb-7">
                <label class="form-label fs-7">{{ t('description') }}</label>
                <Field
                v-model="voucherInfo.voucherDescription"
                rows="10"
                as="textarea"
                class="form-control"
                name="description"
                autocomplete="off"
                />
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="description" />
                  </div>
                </div>
            </div> 
            </div>

            <div class="card-title mt-3 mb-9">
                  <h2 class="fw-bold fs-4">{{ t('whenToUse') }}</h2>
              </div>
          <div class="row" v-for="(n,index) in periods" :key="index">
              <div class="col-md-2 mb-7">
                  <el-time-select
                      v-model="startTime[n]"                        
                      :min-time="endTime[n]"
                      :placeholder="t('start')"
                      start="00:00"
                      step="00:15"
                      end="23:59"
                      size="large"
                      @change="setPeriods(startTime[n], 'startTimeHidden', n)"
                      />
                  <Field type="hidden" :class="`startTimeHidden${n}`" v-model="startTimeHidden[n]" :name="`periods[${n}]start_time`"></Field>
                  <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage :name="`periods[${n}].start_time`" />
                  </div>
                </div>
              </div>
              <div class="col-md-2 mb-7">
                  <el-time-select
                      v-model="endTime[n]"
                      :min-time="startTime[n]"
                      :placeholder="t('end')"
                      start="00:00"
                      step="00:15"
                      end="23:59"
                      size="large"
                      @change="setPeriods(endTime[n], 'finalTimeHidden', n)"
                      />
                      <Field type="hidden" class="finalTimeHidden" v-model="finalTimeHidden[n]" :name="`periods[${n}]final_time`"></Field>
                      <div class="fv-plugins-message-container">
                      <div class="fv-help-block">
                      <ErrorMessage  :name="`periods[${n}].final_time`" />
                      </div>
                  </div>
              </div>
              <div class="col-md-3 mb-7">                  
                <Field
                class="form-control h-45px"
                v-model="periodLabel[n]"
                type="text"
                :name="`periods[${n}]label`"
                autocomplete="off"
                :placeholder="t('periodLabelPlaceholder')"
                />
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage :name="`periods[${n}].label`" />
                  </div>
                </div>
            </div> 
              <div class="col-md-5 mb-7">
                  
                  <!-- Begin voucher Periods -->
                  <div class="symbol symbol-45px me-2" v-for="(day, index2) in weekdays" :key="index2"> 
                      <button 
                       type="button"
                      @click="setPeriods(day.value, 'weekDaystHidden', n)" 
                      title="day" 
                      class="btn btn-outline btn-icon h-45px"     
                      :class="((weekDaysHidden[n]) && weekDaysHidden[n].includes(day.value)) ? 'btn-outline-primary' : 'btn-outline-default'"                                        
                      >
                      {{ day.initial }}                      
                    </button>                               
                  </div>
                  <Field type="hidden" :class="`_weekDaystHidden${n}`" :name="`periods[${n}]days_week`" v-model="weekDaysHidden[n]"></Field>
                  <!-- End voucher Periods -->
                  <div class="symbol  ms-2" v-if="index > 0">
                      <button  type="button" @click="removePeriod(n)" title="Delete" class="btn btn-icon h-45px btn-danger"><i class="bi bi-trash fw-bold fs-3"></i></button>                                  
                  </div>
                  <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage :name="`periods[${n}].days_week`" />
                  </div>                    
                </div>
              </div>
          </div>  

          <div class="row">
              <div class="col-md-2 mb-7">
                  <button type="button" @click="addNewPeriod" class="btn btn-sm fw-bold btn-primary p-3 ps-5 pe-5">
                    {{ t('addNew') }}
                  </button>                    
              </div>
          </div>
        </div>      
    </div>

    <div class="row mt-8">
      <div class="col-md-12">
        <h4 class="anchor fw-bold mb-5" id="basic" data-kt-scroll-offset="50">{{ t('imageUpload') }}</h4>
      </div>
    </div>

    <div class="row mt-2">
      <div 
        class="col-md-2 text-center mb-10" 
        v-for="(upload, index) in uploads" 
        :key="upload.imageId"
      >
        <upload-file
          :label="`${t(upload.label)} (${upload.size})`"
          :field="upload.field"
          :url="upload.url"
          :currentImage="upload.currentImage"
          @remove-upload-file="removeUploadFile(upload.imageId)"
          :info="upload.info"
          :width="upload.width"
          :height="upload.height"
          :device="upload.device"
          :deviceAppInformation="upload.deviceAppInformation"
          :deviceDesktopInformation="upload.deviceDesktopInformation"
        ></upload-file>
        <button 
          class="btn btn-sm btn-icon btn-light-instagram mt-3"
          v-if="index > 1"
          type="button"
          @click="removeUpload(upload.imageId, upload.empty)"
        >
          <i class="bi bi-trash3-fill fs-7"></i>
        </button>
      </div>
      <div class="col-md-2 text-center" v-if="uploads.length<6">
        <div class="card rounded text-center bg-secondary bg-opacity-5 d-flex flex-row flex-column-fluid" style="height: 246px; border:1px dashed #dfdfdf">
          <div class="card-body d-flex flex-row-fluid  flex-center rounded">
            <button        
              type="button"
              class="btn btn-sm btn-primary mt-3"
              @click="addNewUpload"
            >
              {{ t('AddBtn') }}
            </button>
          </div>    
        </div>
      </div>
    </div>

     <!--begin::Input group-->
     <div class="row mt-8">
            <!--begin::Col-->
            <div class="col-lg-8 d-flex justify-content-end flex-lg-grow-1">
              <router-link to="/partner/vouchers" class="btn btn-secondary w-150px me-5">{{ t('cancel') }}</router-link>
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
  import { defineComponent, ref, onBeforeMount, computed, onMounted } from "vue";
  import { ErrorMessage, Field, Form as VForm } from "vee-validate";
  import * as Yup from "yup";
  import Multiselect from "@vueform/multiselect";
  import { useCompanyStore} from "@/stores/partner/company";
  import { useVoucherStore, type Voucher } from "@/stores/partner/voucher";
  import {useToast} from 'vue-toast-notification';
  import 'vue-toast-notification/dist/theme-sugar.css';
  import { useRoute, useRouter } from "vue-router";  
  import Skeleton from "@/components/skeleton/SkeletonForm.vue";
  import { weekDays } from "@/core/data/weekdays";
  import { useI18n } from "vue-i18n";
  import UploadFile from '@/components/upload/Upload.vue';
  import { v4 as uuidv4 } from "uuid";

  export default defineComponent({
    name: "voucher-edit",   
    components:{
      Field,
      VForm,
      ErrorMessage,
      Multiselect,
      Skeleton,
      UploadFile
    },
    setup() {
      const { t } = useI18n();
      const skeletonLoading = ref(true);
      const router = useRouter();    
      const route = useRoute();

      const voucherStore  = useVoucherStore();
      const companyStore  = useCompanyStore();
      const companies     = ref();

      const weekdays = computed(() => weekDays.map(wd => {
        return Object.assign({}, wd, { initial: t(wd.initial) });
      }));

      const voucherId = route.params.voucherId;

      const voucherInfo = ref<Voucher>({
        voucherId:"",
        companyId: "",
        voucherTitle: "",
        voucherDescription:"",
        voucherPeriods:[{   
          voucher_id:"",
          start_time:"",
          final_time:"",
          days_week:"",
          label:"",
          updated_at:"",
        }]
      });

      /* Begin Multiselect Companies*/  
      const optionsCompanies = ref({
        mode: "single",
        loading:true,
        maxHeight:300,        
        options: ["Loading..."],
        searchable: true,
        createTag: false,
        initialValues:""
      });
      /* End Multiselect Companies*/  

      const periods = ref([0]);
      const weekDaysHidden = ref<any>([]);
      const periodLabel = ref<any>([""]); 

      const startTimeHidden = ref([""]);
      const startTime = ref([""]);

      const endTime = ref([""]);      
      const finalTimeHidden = ref([""]);     
      
       

      onBeforeMount(async () => {        
        try {

          /* Begin Load Voucher */
          const {voucher} = await voucherStore.getVoucherById(voucherId);
          voucherInfo.value = voucher;
          /* End Load Voucher */

          /* Begin Load Companies */
          const allCompanies = await companyStore.getAllCompanies();
          companies.value = allCompanies.data.map(s=>({value:s.companyId, label:s.companyBusinessName}));
          optionsCompanies.value.options = companies.value;
          optionsCompanies.value.loading = false;
          optionsCompanies.value.initialValues = `${voucherInfo.value.voucherCompany?.id}`;
          settMultiselect(optionsCompanies.value.initialValues);
          /* End Load Companies */

          if(voucherInfo.value.voucherPeriods.length > 0)
            periods.value =  Array.from(Array(voucherInfo.value.voucherPeriods.length), (_, index) => index);

          //Populate fields that contens week days
          if(periods.value.length > 0) {            
            voucherInfo.value.voucherPeriods.map(function(item, i) {
              startTime.value[i] = item.start_time;
              startTimeHidden.value[i] = item.start_time;
              endTime.value[i] = item.final_time;
              finalTimeHidden.value[i] = item.final_time;
              periodLabel.value[i] = item.label;
              weekDaysHidden.value[i] = item.days_week;
            })
          }
          
          skeletonLoading.value=false;         

        }finally{}
      });
   
      const toast = useToast();
      const submitButton = ref<HTMLButtonElement | null>(null);
      const companyHidden = ref();      
      
      const settMultiselect = (e)=>{
        let el = document.querySelector('.companyHidden');

        if (el)
        companyHidden.value = "";

        if(e && e.length > 0)
        companyHidden.value = e;
      };

      const setPeriods = (val, vm, n: any) => {                

          if(vm == 'startTimeHidden') 
              startTimeHidden.value[n] = val;

          if(vm == 'finalTimeHidden')
              finalTimeHidden.value[n] = val;

          if(vm == 'weekDaystHidden') {      
              if(weekDaysHidden.value[n]) {
                let selectedItems = (document.querySelector(`._weekDaystHidden${n}`) as HTMLInputElement);
                  let arr = selectedItems.value.split(",")
                  if(!arr.includes(val)) {
                      arr.push(val);                        
                  }else{                 
                      let index = arr.indexOf(val);
                      arr.splice(index, 1);
                  }
                  if(arr.length == 0) {
                    weekDaysHidden.value[n] = undefined;
                  }else{
                    weekDaysHidden.value[n] = arr
                  }                    
              }else{   
                weekDaysHidden.value[n] = [val];
              }                     
          }
      };

      const addNewPeriod = () => {
          periods.value = Array.from(Array(periods.value.length+1), (_, index) => index);    
      }

      const removePeriod = (p) => {
          let index = periods.value.indexOf(p);
          if (index >= 0) {
              periods.value.splice( index, 1 );
              startTime.value[p] = "";
              endTime.value[p] = "";
              weekDaysHidden.value[p] = undefined;
              periodLabel.value[p] = "";
          }
      }

      const create = computed(() => Yup.object().shape({
        title: Yup.string().required(t("customRequiredValidation", { field: t("title") })).label(t("title")),
        description: Yup.string().required(t("customRequiredValidation", { field: t("description") })).label(t("description")),
        company_id: Yup.string().required(t("customRequiredValidation", { field: t("company") })).label(t("company")),
        periods: Yup.array().of(
            Yup.object().shape({
              start_time: Yup.string().required(t("customRequiredValidation", { field: t("start") })).label(t("start")),
              final_time: Yup.string().required(t("customRequiredValidation", { field: t("end") })).label(t("end")),
              days_week: Yup.array().required(t("customRequiredValidation", { field: t("weekdays") })).label(t("weekdays")),
              label: Yup.string().nullable().label(t("label")),
            })
          ),
      }));
        
      const onSubmitCreate = async (values: any) => {
        submitButton.value!.disabled = true;
        submitButton.value?.setAttribute("data-kt-indicator", "on");

        const data = await voucherStore.updateVoucher(voucherId, values);

        const error = Object.values(voucherStore.errors);

        if ((!error || error.length == 0) && data.voucher.voucherId) {
          toast.success(
            t("successfullySaved"),
            {
              duration:2000,
              position:"top-right",
              pauseOnHover:true
            }
          );

          router.push({ name: 'edit_voucher_partner', params: { companyId: data.voucher.voucherId } })

        } else {
          toast.error(          
            t("errorUpdating") + error,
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

      const uploads = ref<any[]>([]);

      const defaultUploads = ref([
        {
          imageId:uuidv4(),
          label: 'couponCoverImageTitle',
          size: '200x200',
          field: 'image',
          url: `v1/partner/vouchers/${voucherId}/images/cover/both`,
          currentImage: '',
          info:  `<div style="text-align: center;">${t('couponCoverImageDescription')}</div>`,
          device: 'both',
          width:400,
          height:400,
          empty:true,
          deviceAppInformation:`<img src="/media/coupon/cover_mobile_coupon.png" alt="Tooltip Image" width="100%" />`,
          deviceDesktopInformation:`<img src="/media/coupon/cover_coupon.png" alt="Tooltip Image" width="100%" />`,
        },
        {
          imageId:uuidv4(),
          label: 'couponHeaderImageTitle',
          size: '400x204',
          field: 'image',
          url: `v1/partner/vouchers/${voucherId}/images/header/mobile`,
          currentImage: '',
          info:  `<div style="text-align: center;">${t('couponHeaderImageTitle')}</div>`,
          device: 'mobile',
          width:400,
          height:204,
          empty:true,
          deviceAppInformation:`<img src="/media/coupon/header_mobile_coupon.png" alt="Tooltip Image" width="100%" />`,
          deviceDesktopInformation:`<img src="/media/coupon/cover_coupon.png" alt="Tooltip Image" width="100%" />`
        },
      ]);

      const fetchVoucherImages = async () => {
        try {
          const response = await voucherStore.getVoucherImages(voucherId);
          const images = response.data;

          // Resetar `uploads` para imagens fixas
          uploads.value = [...defaultUploads.value];

          images.forEach((image: any) => {
            if (image.image_type === "cover") {
              uploads.value[0].currentImage = image.image_path;
              uploads.value[0].imageId = image.id;
              uploads.value[0].url = `v1/partner/vouchers/${voucherId}/images/${image.image_type}/${image.display_type}?imgId=${image.id}`;
            } else if (image.image_type === "header") {
              uploads.value[1].currentImage = image.image_path;
              uploads.value[1].imageId = image.id;
              uploads.value[1].url = `v1/partner/vouchers/${voucherId}/images/${image.image_type}/${image.display_type}?imgId=${image.id}`;
            } else if (image.image_type === "carousel") {
              uploads.value.push({
                url: `v1/partner/vouchers/${voucherId}/images/${image.image_type}/${image.display_type}?imgId=${image.id}`,
                imageId:image.id,
                label: "couponThumbnailImageCarousel",
                size: "500x500",
                field: "image",
                currentImage: image.image_path,
                info: t("InternalCouponImageDescription"),
                device: "both",
                width: 400,
                height: 400,
                empty:false,
                deviceAppInformation:'<img src="/media/coupon/carousel_mobile_coupon.png" alt="Tooltip Image" width="100%" />',
                deviceDesktopInformation:'<img src="/media/coupon/carousel_desktop_coupon.png" alt="Tooltip Image" width="100%" />'
              });
            }
          });
        } catch (error) {
          console.error("Erro ao buscar imagens do cupom:", error);
        }
      };

      onMounted(fetchVoucherImages);

      const addNewUpload = () => {        
        if (uploads.value.length < 6) {
          uploads.value.push({
            imageId:uuidv4(),
            label: 'couponThumbnailImageCarousel',
            size: '500x500',
            field: 'image',
            url: `v1/partner/vouchers/${voucherId}/images/carousel/both`,
            currentImage: '',
            info: t('InternalCouponImageDescription'),
            device: 'both',
            width:200,
            height:200,
            empty:true,
            deviceAppInformation:'',
            deviceDesktopInformation:''
          });
      }
      };

      const removeUpload = (imageId?: string, empty?: boolean) => {
        uploads.value = uploads.value.filter((upload) => upload.imageId !== imageId);
        if (imageId && !empty) {
          removeUploadFile(imageId);
        }
      };

      const removeUploadFile = async (imageId) => {
        const removeImage = await voucherStore.deleteVoucherImage(voucherId, imageId);
        if(removeImage){
          //uploads.value = uploads.value.filter((upload) => upload.imageId !== imageId);
          toast.success(t('imageDeletedSuccessfully'), {
            duration: 2000,
            position: 'top-right',
            pauseOnHover: true,
          });
        } 
      };

      return {
        skeletonLoading,
        voucherInfo,
        create,
        onSubmitCreate,
        submitButton,
        optionsCompanies,
        settMultiselect,
        setPeriods,
        companyHidden,
        startTime,
        endTime,
        periodLabel,
        weekdays,
        weekDaysHidden,
        periods,
        addNewPeriod,
        removePeriod,
        startTimeHidden,
        finalTimeHidden,
        t,
        removeUploadFile,
        defaultUploads,
        addNewUpload,
        removeUpload,
        uploads
      };
    }
  });
 
  </script>
  