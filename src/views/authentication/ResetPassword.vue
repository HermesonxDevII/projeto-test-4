<template>
  <div class="content-card-login">
          <div class="form-account w-form">
        <!--begin::Form-->
        <VForm
          class="form w-100"
          id="kt_login_signin_form"
          @submit="onSubmitLogin"
          :validation-schema="login"
        >
        <h2 class="title-login">{{ t('resetYourPassword') }}</h2>
          <!--begin::Input group-->
          <div class="fv-row mb-10">
            <!--begin::Label-->
            <label class="label">{{ t('email') }}</label>
            <!--end::Label-->

            <!--begin::Input-->
            <Field
              tabindex="1"
              class="text-field margin-bottom-small w-input"
              type="text"
              name="email"
              autocomplete="off"
              v-model="email"
            />
            <!--end::Input-->
            <div class="fv-plugins-message-container">
              <div class="fv-help-block">
                <ErrorMessage name="email" />
              </div>
            </div>
          </div>
          <!--end::Input group-->

          <!--begin::Input group-->
          <div class="fv-row mb-10">
              <label class="label">{{ t('password') }}</label>      

            <!--begin::Input-->
            <Field
              tabindex="2"
              class="text-field margin-bottom-small w-input"
              type="password"
              name="password"
              autocomplete="off"
            />
            <!--end::Input-->
            <div class="fv-plugins-message-container">
              <div class="fv-help-block">
                <ErrorMessage name="password" />
              </div>
            </div>

            <!--begin::Input-->
            <Field
              type="hidden"
              name="device_name"
              autocomplete="off"
              value="insominia"
            />
            <!--end::Input-->
          </div>
          <!--end::Input group-->

          <!--begin::Input group-->
          <div class="fv-row mb-10">
            <!--begin::Wrapper-->
            <div class="d-flex flex-stack mb-2">
              <!--begin::Label-->
              <label class="label">{{ t('confirmNewPassword') }}</label>         
              <!--end::Label-->         
            </div>
            <!--end::Wrapper-->

            <!--begin::Input-->
            <Field
              tabindex="2"
              class="text-field w-input"
              type="password"
              name="password_confirmation"
              autocomplete="off"
            />
            <!--end::Input-->
            <div class="fv-plugins-message-container">
              <div class="fv-help-block" style="margin-top:-10px">
                <ErrorMessage name="password_confirmation" />
              </div>
            </div>

            <!--begin::Input-->
            <Field
              type="hidden"
              name="device_name"
              autocomplete="off"
              value="insominia"
            />
            <!--end::Input-->
          </div>
          <!--end::Input group-->

          <div class="group-submit-account">
            <Field
              type="hidden"
              name="token"
              v-model="token"
              autocomplete="off"
            />
            <!--begin::Submit button-->
            <button
              tabindex="3"
              type="submit"
              ref="submitButton"
              id="kt_sign_in_submit"
              class="subbmit-button w-button"
            >
              <span class="indicator-label">{{ t('send') }}</span>

              <span class="indicator-progress">
                {{ t('pleaseWait') }}...
                <span
                  class="spinner-border spinner-border-sm align-middle ms-2"
                ></span>
              </span>
            </button>
          </div>
          <!--end::Actions-->
        </VForm>
        <!--end::Form-->
      </div>
  </div>

</template>

<script lang="ts">
import { computed, defineComponent, ref } from "vue";
import { ErrorMessage, Field, Form as VForm } from "vee-validate";
import { useAuthStore, type User } from "@/stores/auth";
import { useRoute, useRouter } from "vue-router";
import Swal from "sweetalert2/dist/sweetalert2.js";
import * as Yup from "yup";
import { useI18n } from "vue-i18n";

export default defineComponent({
  name: "sign-in",
  components: {
    Field,
    VForm,
    ErrorMessage,
  },
  setup() {
    const { t } = useI18n();
    const store = useAuthStore();
    const router = useRouter();
    const route = useRoute();      
    const token = route.params.token;
    const email = route.query.email;

    const submitButton = ref<HTMLButtonElement | null>(null);

    //Create form validation object
    const login = computed(() => Yup.object().shape({
      email: Yup.string().email(t("emailValidation")).required(t("requiredValidation")).label(t("email")),
      password: Yup.string().min(4, t("minStringValidation", { field: t("password"), min: 4 })).required(t("requiredValidation")).label(t("password")), 
      password_confirmation: Yup.string()
        .required(t("requiredValidation"))
        .oneOf([Yup.ref("password"), null], t("passwordsMustMatchValidation"))
        .label(t("confirmPassword")),    
    }));

    //Form submit function
    const onSubmitLogin = async (values: any) => {
      values = values as User;
      // Clear existing errors
      store.logout();

      if (submitButton.value) {
        // eslint-disable-next-line
        submitButton.value!.disabled = true;
        // Activate indicator
        submitButton.value.setAttribute("data-kt-indicator", "on");
      }

      // Send login request
      await store.passwordReset(values);

      const error = Object.values(store.errors);

      if (error.length === 0) {

        Swal.fire({
          text: "Senha alterada com sucesso!",
          icon: "success",
          buttonsStyling: false,
          confirmButtonText: "Ok",
          heightAuto: false,
          customClass: {
            confirmButton: "btn fw-semobold btn-light-primary",
          },
        }).then(() => {
          router.push({ name: 'sign-in' });
        });
        
      } else {
        Swal.fire({
          text: error[0] as string,
          icon: "error",
          buttonsStyling: false,
          confirmButtonText: "Tente novamente!",
          heightAuto: false,
          customClass: {
            confirmButton: "btn fw-semobold btn-light-danger",
          },
        }).then(() => {
          store.errors = {};
        });
      }

      //Deactivate indicator
      submitButton.value?.removeAttribute("data-kt-indicator");
      // eslint-disable-next-line
        submitButton.value!.disabled = false;
    };

    return {
      onSubmitLogin,
      login,
      submitButton,
      token,
      email,
      t,
    };
  },
});
</script>
