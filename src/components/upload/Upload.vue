<template>
  <div class="overflow-hidden position-relative card-rounded">
  <!--begin::Ribbon-->
  <div class="ribbon ribbon-triangle ribbon-bottom-end border-primary">
        <!-- start::Icon device -->

        <div class="ribbon-icon ms-3 mt-n2 cursor-pointer" v-if="device == 'both'">
          <div class="d-flex flex-column flex-column-fluid">
            <i class="bi bi-display fs-8 text-white mb-1"  data-bs-html="true"  v-tooltip :title="deviceDesktopInformation"></i>
            <i class="bi bi-phone fs-8 text-white"  data-bs-html="true" v-tooltip :title="deviceAppInformation"></i>
          </div>            
        </div>
       <div class="ribbon-icon ms-1" v-if="device == 'mobile'">
            <i class="bi bi-phone fs-4 text-white cursor-pointer" data-bs-html="true" v-tooltip :title="deviceAppInformation"></i>
        </div>
        <div class="ribbon-icon ms-1"  v-if="device == 'desktop'">
            <i class="bi bi-display fs-4 text-white cursor-pointer" data-bs-html="true" v-tooltip :title="deviceDesktopInformation"></i>
        </div>
        <!--end::Icon device-->
    </div>
    <!--end::Ribbon-->
  <div class="card bg text-center">
        <div class="card-header p-3 pt-4 pb-3 text-center">
          <label class="form-label fs-8  text-center">
            {{ label || t('image') }} <br/>
            <i v-if="info" class="ki-outline ki-information-5 fs-5 text-primary cursor-pointer" data-bs-html="true" v-tooltip :title="info"></i>
          </label>
        </div>
        <div class="card-body"><!--begin::Image input-->
          <div class="image-input image-input-outline">
                <!--begin::Preview existing avatar-->
                <div
                  class="image-input-wrapper w-85px h-85px cursor-pointer"
                  :style="`background-image: url(${imgDataUrl})`" 
                  @click="toggleShow"                 
                ></div>
                <!--end::Preview existing avatar-->

                <!--begin::Label-->
                <label
                  class="btn btn-icon btn-circle btn-active-color-primary w-25px h-25px bg-body shadow"
                  data-kt-image-input-action="change"                  
                  @click="toggleShow"
                >
                  <i class="bi bi-cloud-arrow-up fs-3"></i>
                  <!--end::Inputs-->
                </label>
                <!--end::Label-->

                <!--begin::Remove-->
                <span v-if="closeIcon"
                  class="btn btn-icon btn-circle btn-active-color-primary w-25px h-25px bg-body shadow"
                  data-kt-image-input-action="remove"
                  data-bs-toggle="tooltip"
                  title="Remove avatar"
                  @click="removeThumb"
                >
                  <i class="bi bi-x fs-2"></i>
                </span>
                <!--end::Remove--></div>
              <div class="card-footer border-0 p-0 pt-2 fs-8 fst-italic text-primary">png, jpg, jpeg.</div>
        </div>
      </div>  
    <crop-upload 
      :field="field"
      :url="endPointUpload"
      @crop-success="cropSuccess"
      @crop-upload-success="cropUploadSuccess"
      @crop-upload-fail="cropUploadFail"
      v-model="show"
      :headers="headers"
      noCircle
      :withCredentials="true"
      :width="width"
      :height="height"
      :lang-type="langType"
      >
    </crop-upload>
  </div>
</template>

<script lang="ts">
import { computed, defineComponent, ref} from "vue";
import cropUpload from 'vue-image-crop-upload';
import JwtService from "@/core/services/JwtService";
import {useToast} from 'vue-toast-notification';
import 'vue-toast-notification/dist/theme-sugar.css';
import { useI18n } from "vue-i18n";

export default defineComponent({
    name: "upload-file",
    emits:['remove-upload-file'],
    props:{
            url:String,
            width:{
              type:Number,
              default:200,
              required:false
            },
            height:{
              type:Number,
              default:200,
              required:false
            },
            currentImage:String,
            field:{
              type:String,
              default:"image"
            },
            label:{
              type:String,
              required:false
            },
            info:{
              type:String,
              required:false
            },
            device:{
              type:String,
              default:'both',
              required:false              
            },
            deviceAppInformation:{
              type:String,
              required:false 
            },
            deviceDesktopInformation:{
              type:String,
              required:false 
            }
    },
    components:{
        cropUpload
    },
    setup(props, { emit }) {
      const { t, locale } = useI18n();
      const show = ref(false);
      const closeIcon = ref(false);      
      const headers = {
				Authorization: `Bearer ${JwtService.getToken()}`
			}
      const toast = useToast();

      const imgDataUrl = ref('/media/default/picture_default.svg');

      if(props.currentImage){
        imgDataUrl.value = import.meta.env.VITE_APP_API_URL+ props.currentImage;   
        closeIcon.value = true; 
      }     
      
      const toggleShow = () => {
        show.value = !show.value;
      } 

      const cropSuccess = (imgUrl) => {
		    imgDataUrl.value = imgUrl;
        closeIcon.value = true;        
	    }

      const removeThumb = () => {
        imgDataUrl.value = '/media/default/picture_default.svg';
        closeIcon.value = false;
        emit("remove-upload-file", true);
      }

      const cropUploadSuccess = (jsonData, field) => {	}

      const cropUploadFail = (err) => {
				toast.error(          
            err + ' ' + t('cropUploadFailText'),
            {
              duration:6000,
              position:"top-right",
              pauseOnHover:true
            }
          );  
			}

      const endPointUpload = import.meta.env.VITE_APP_API_URL+props.url;

      const deviceAppInformation = computed(() => props.deviceAppInformation || t('deviceAppInformation'));
      const deviceDesktopInformation = computed(() => props.deviceDesktopInformation || t('deviceDesktopInformation'));

      const cropLangs = {
        en: 'en',
        ptBr: 'pt-br'
      };

      const langType = cropLangs[locale.value];

      return {
        show,
        toggleShow,
        imgDataUrl,
        headers,
        cropSuccess,
        removeThumb,
        closeIcon,
        cropUploadSuccess,
        cropUploadFail,
        endPointUpload,
        t,
        deviceAppInformation,
        deviceDesktopInformation,
        langType
      };
    }    
  });
</script>