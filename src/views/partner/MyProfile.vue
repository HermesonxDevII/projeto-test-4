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
              <div class="card-title flex-column gap-1">
                <h2 class="fw-bold">{{ t(`${$route.meta.caption}`) }}</h2>
                <a href="#" class="fs-7 fw-semibold" @click.prevent="editAccountLink">{{ t('editOnboardingText') }}</a>
              </div>
            </div>
            <div class="row">
              <div class="col-12 col-md-4 mb-7">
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
              <div class="col-12 col-md-4 mb-7">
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
              <div class="col-12 col-md-4 mb-7">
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

              <div class="col-md-12 mb-7">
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

            </div>                  
            <div class="row">
                <div class="col-md-3 ">
                  <upload-file           
                  v-if="uploadDataLoaded"
                  :url="'v1/partner/users/upload/' + userInfo.userId"
                  :label="t('photoProfile')"
                  :currentImage="currentImage"
                  @remove-upload-file="removeUploadFile"
                  ></upload-file>
                  <h6 v-else>{{ t('loadingImage') }}</h6>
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
    import { useProfileStore , type User} from "@/stores/partner/profile";
    import {useToast} from 'vue-toast-notification';
    import 'vue-toast-notification/dist/theme-sugar.css';
    import uploadFile from '@/components/upload/Upload.vue';
    import { useRoute } from "vue-router";  
    import Skeleton from "@/components/skeleton/SkeletonForm.vue";
    import { useI18n } from "vue-i18n";
    import { useStripeStore } from "@/stores/partner/stripe";
  
    export default defineComponent({
      name: "my-profile",   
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
        const userStore = useProfileStore();
        const stripeStore = useStripeStore();
        const uploadDataLoaded = ref(false);
        const currentImage = ref("");
  
        const removeUploadFile = (e) => {
          if(e){
              userStore.removeAvatarUser(userInfo.value.userId);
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
  
        const userInfo = ref<User>({
          userId:"",
          userName: "",
          userEmail: "",
          userAbout: "",
          userUserName:"",
          userPhotoProfile:"",
          userRoleId:""
        });
  
        onBeforeMount(async () => {        
          try {
            /* Begin Load User */
            const {user} = await userStore.me();
            userInfo.value = user;
            if(userInfo.value.userPhotoProfile)
              currentImage.value = userInfo.value.userPhotoProfile;

            /* End Load User */      
            uploadDataLoaded.value = true;        
            skeletonLoading.value=false;    
          }finally{}
        });   
        
        const toast = useToast();
        const submitButton = ref<HTMLButtonElement | null>(null);
  
        /* Begin validate form */
        const update = computed(() => Yup.object().shape({
          name: Yup.string().required(t("customRequiredValidation", { field: t("name") })).label(t("name")),
          username: Yup.string().max(30, t("maxStringValidation", { field: t("username"), max: 30 })).required(t("customRequiredValidation", { field: t("username") })).label(t("username")),
          email: Yup.string().min(4, t("minStringValidation", { field: t("email"), min: 4 })).required(t("customRequiredValidation", { field: t("email") })).email(t("customEmailValidation", { field: t("email") })).label(t("email")),
          password: Yup.string().nullable().label(t("password")),
          password_confirmation: Yup.string().when('password', {
              is: password => password != null,
              then: Yup
                  .string()
                  .required(t("customRequiredValidation", { field: t("confirmPassword") }))
                  .oneOf([Yup.ref("password"), null], t("passwordsMustMatchValidation"))
                  .label(t("confirmPassword")),
              }),
        }));
        /* End validate form */
  
        /* Begin submit form */
          const onSubmitUpdate = async (values: any) => {   
          values = values;
          submitButton.value!.disabled = true;
          submitButton.value?.setAttribute("data-kt-indicator", "on");
          
          const data = await userStore.updateUser(userInfo.value.userId, values);      
          const error = Object.values(userStore.errors);
  
          if ((!error || error.length == 0) && data.user.userId){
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

        const editAccountLink = async () => {
          const { url } = await stripeStore.getAccountOnboardingLink();

          window.location = url;
        }
  
        return {
          editAccountLink,
          skeletonLoading,
          update,
          onSubmitUpdate,
          submitButton,
          userInfo,
          currentImage,
          uploadDataLoaded,
          removeUploadFile,
          t
        };
      }
    }); 
    </script>
    