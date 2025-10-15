<template>
  <div id="pagina" class="d-flex flex-column h-100vh">
    <div class="topo">
      <div class="container">
        <AppAlert/>
        <div class="grid">
          <a href="/customer/settings">
            <svg width="10" height="18" viewBox="0 0 10 18" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 17L1 9L9 1" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </a>
          <h1>{{ t('myProfile') }}</h1>
          <div></div>
        </div>
      </div>
    </div>

    <div class="container list-box">

      <div class="perfil">

        <VForm 
          v-if="!skeletonLoading"
          novalidate
          @submit="onSubmitUpdate"
          :validation-schema="update"
        >
          
          <div class="img">
            <!-- <img src="@/assets/mobile/images/sheldon.png" alt=""> -->
            <upload-file
              v-if="uploadDataLoaded"
              :url="'v1/customer/users/upload/' + userInfo.userId"
              :label="t('photoProfile')"
              :currentImage="currentImage"
              @remove-upload-file="removeUploadFile"
            ></upload-file>
            <h6 v-else>Carregando imagem...</h6>
          </div>	

          <div class="form-item">
            <label for="">{{ t('fullName') }}</label>
            <Field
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

          <div class="form-item">
            <label for="">{{ t('username') }}</label>
            <Field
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

          <div class="form-item">
            <label for="">{{ t('email') }}</label>
            <Field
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

          <div class="form-item">
            <label for="">{{ t('password') }}</label>
            <Field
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

          <div class="form-item">
            <label for="">{{ t('confirmPassword') }}</label>
            <Field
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

          <div class="form-item">
            <label class="form-label fs-7">{{ t('address') }}</label>
            <Field
              class="form-control"
              type="text"
              name="address"
              autocomplete="off"
              v-model="userInfo.userAddress"
            />
            <div class="fv-plugins-message-container">
              <div class="fv-help-block">
                <ErrorMessage name="address" />
              </div>
            </div>
          </div>
          <div class="form-item">
            <label class="form-label fs-7">{{ t('neighborhood') }}</label>
            <Field
              class="form-control"
              type="text"
              name="neighborhood"
              autocomplete="off"
              v-model="userInfo.userNeighborhood"
            />
            <div class="fv-plugins-message-container">
              <div class="fv-help-block">
                <ErrorMessage name="neighborhood" />
              </div>
            </div>
          </div>
          <div class="form-item">
            <label class="form-label fs-7">{{ t('number') }}</label>
            <Field
              class="form-control"
              type="text"
              name="number"
              autocomplete="off"
              v-model="userInfo.userNumber"
            />
            <div class="fv-plugins-message-container">
              <div class="fv-help-block">
                <ErrorMessage name="number" />
              </div>
            </div>
          </div>
          <div class="form-item">
            <label class="form-label fs-7">{{ t('zipcode') }}</label>
            <Field
              class="form-control"
              type="text"
              name="zipcode"
              autocomplete="off"
              v-model="userInfo.userZipcode"
            />
            <div class="fv-plugins-message-container">
              <div class="fv-help-block">
                <ErrorMessage name="zipcode" />
              </div>
            </div>
          </div>
          <div class="form-item">
            <label class="form-label fs-7">{{ t('complement') }}</label>
            <Field
              class="form-control"
              type="text"
              name="complement"
              autocomplete="off"
              v-model="userInfo.userComplement"
            />
            <div class="fv-plugins-message-container">
              <div class="fv-help-block">
                <ErrorMessage name="complement" />
              </div>
            </div>
          </div>
          <div class="form-item">
            <label class="form-label fs-7">{{ t('state') }}</label>
            <Field
              class="form-control"
              type="text"
              name="state"
              autocomplete="off"
              v-model="userInfo.userState"
            />
            <div class="fv-plugins-message-container">
              <div class="fv-help-block">
                <ErrorMessage name="state" />
              </div>
            </div>
          </div>
          <div class="form-item">
            <label class="form-label fs-7">{{ t('city') }}</label>
            <Field
              class="form-control"
              type="text"
              name="city"
              autocomplete="off"
              v-model="userInfo.userCity"
            />
            <div class="fv-plugins-message-container">
              <div class="fv-help-block">
                <ErrorMessage name="city" />
              </div>
            </div>
          </div>

          <button type="submit" class="btn roxo">{{ t('save') }}</button>
        </VForm>

      </div>

    </div>
  </div>
</template>
      
<script lang="ts">
  import { defineComponent, ref, onBeforeMount, computed} from "vue";
  import { ErrorMessage, Field, Form as VForm } from "vee-validate";
  import * as Yup from "yup";
  import Multiselect from "@vueform/multiselect";
  import { useProfileStore , type User} from "@/stores/customer/profile";
  import {useToast} from 'vue-toast-notification';
  import 'vue-toast-notification/dist/theme-sugar.css';
  import uploadFile from '@/components/upload/Upload.vue';
  import { useRoute } from "vue-router";  
  import Skeleton from "@/components/skeleton/SkeletonForm.vue";
  import { useI18n } from "vue-i18n";
  import AppAlert from "@/components/customer/mobile/AppAlert.vue";

  export default defineComponent({
    name: "mobile-my-profile",   
    props:{

    },
    components:{
      Field,
      VForm,
      ErrorMessage,
      Multiselect,
      uploadFile,
      Skeleton,
      AppAlert
    },
    setup() {
      const { t } = useI18n();
      const skeletonLoading = ref(true);    
      const userStore = useProfileStore();
      const uploadDataLoaded = ref(false);
      const currentImage = ref("");
      // const userPassword = ref("");
      // const confirmUserPassword = ref("");

      const removeUploadFile = (e) => {
        if(e){
            userStore.removeAvatarUser(userInfo.value.userId);
          toast.success(
            'Imagem excluída com sucesso',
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
        userUserName:"",
        userPhotoProfile:"",
        userRoleId:"",
        userAddress:"",
        userNeighborhood:"",
        userNumber:"",
        userComplement:"",
        userState:"",
        userCity:"",
        userZipcode:""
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

      /* Begin validate form */
      const update = computed(() => Yup.object().shape({
        name: Yup.string().required(t("customRequiredValidation", { field: t("name") })).label(t("name")),
        username: Yup.string().required(t("customRequiredValidation", { field: t("username") })).max(30, t("maxStringValidation", { field: t("username"), max: 30 })).required(t("customRequiredValidation", { field: t("username") })).label(t("username")),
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
        // const values = {
        //   email: userInfo.value.userEmail,
        //   name: userInfo.value.userName,
        //   username: userInfo.value.userUserName
        // };

        // if (userPassword.value && userPassword.value === confirmUserPassword.value) {
        //   values.password = userPassword.value;
        // }

        values = values;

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
      };
      /* End submit form */



      return {
        skeletonLoading,
        update,
        onSubmitUpdate,
        userInfo,
        currentImage,
        uploadDataLoaded,
        removeUploadFile,
        t
        // userPassword,
        // confirmUserPassword
      };
    }
  }); 
</script>
      
<style scoped>
#pagina .topo,
#pagina .topo .grid {
  padding-top: 28px;
}
.d-flex {
  display: flex;
}
.flex-column {
  flex-direction: column;
}
.h-100vh {
  height: 100vh;
}
.list-box {
  background-color: #FFF;
  padding-bottom: 84px;
  flex-grow: 1;  
  width: 100%;
}
.fv-plugins-message-container .fv-help-block {
  color: #f1416c;
  font-size: 12px;
}
</style>

<style>
.image-input:not(.image-input-empty) {
    background-image: none !important;
}
.image-input {
  position: relative;
  display: inline-block;
  border-radius: 0.475rem;
  background-repeat: no-repeat;
  background-size: cover;
}

.image-input.image-input-outline .image-input-wrapper {
    border: 3px solid #ffffff;
    box-shadow: 0 0.5rem 1.5rem 0.5rem #00000013;
}

.image-input [data-kt-image-input-action=cancel], .image-input [data-kt-image-input-action=remove] {
    position: absolute;
    left: 100%;
    top: 100%;
}
.image-input .image-input-wrapper {
    width: 120px;
    height: 120px;
    border-radius: 0.475rem;
    background-repeat: no-repeat;
    background-size: cover;
}

.cursor-pointer {
    cursor: pointer;
}

.h-125px {
    height: 125px !important;
}

.w-125px {
    width: 125px !important;
}

.btn-icon:not(.btn-outline):not(.btn-dashed):not(.border-hover):not(.border-active):not(.btn-flush), .vue-image-crop-upload .vicp-wrap .vicp-step1 .vicp-operate a.btn-icon:not(.btn-outline):not(.btn-dashed):not(.border-hover):not(.border-active):not(.btn-flush), .vue-image-crop-upload .vicp-wrap .vicp-step2 .vicp-operate a.btn-icon:not(.btn-outline):not(.btn-dashed):not(.border-hover):not(.border-active):not(.btn-flush) {
    border: 0;
}

.btn-icon.btn-circle, .vue-image-crop-upload .vicp-wrap .vicp-step1 .vicp-operate a.btn-icon.btn-circle, .vue-image-crop-upload .vicp-wrap .vicp-step2 .vicp-operate a.btn-icon.btn-circle {
    border-radius: 50%;
}

.image-input [data-kt-image-input-action=change] {
    left: 100%;
    top: 0;
}

.image-input [data-kt-image-input-action] {
    cursor: pointer;
    position: absolute;
    transform: translate(-50%, -50%);
}

.btn-icon, .vue-image-crop-upload .vicp-wrap .vicp-step1 .vicp-operate a.btn-icon, .vue-image-crop-upload .vicp-wrap .vicp-step2 .vicp-operate a.btn-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  height: calc(1.5em + 1.55rem + 2px);
  width: calc(1.5em + 1.55rem + 2px);
  background: #FFF !important;
  color: #a1a5b7;
  box-shadow: 0 0.5rem 1.5rem 0.5rem #00000013;
}
</style>