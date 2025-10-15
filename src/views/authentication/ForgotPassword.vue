<template>

  <div class="content-card-login">
          <div class="form-account w-form">
              <VForm
                class="form w-100 fv-plugins-bootstrap5 fv-plugins-framework"
                @submit="onSubmitForgotPassword"
                id="kt_login_password_reset_form"
                :validation-schema="forgotPassword"
              >

              <h2 class="title-login">{{ t('recoverYourPassword') }}</h2>
              <label for="email" class="label">{{ t('email') }}</label>              
              <Field
                class="text-field margin-bottom-small w-input"
                type="email"
                name="email"
                autocomplete="off"
                maxlength="256"
                data-name="Email" 
                placeholder="Insira seu email" 
                id="email"
              />
              <div class="fv-plugins-message-container">
                <div class="fv-help-block">
                  <ErrorMessage name="email" />
                </div>
              </div>       
              
              <div class="group-submit-account">
                <button
                  type="submit"
                  ref="submitButton"
                  id="kt_password_reset_submit"
                  class="subbmit-button w-button"
                >
                  <span class="indicator-label">{{ t('send') }}</span>
                  <span class="indicator-progress">
                    Aguarde, por favor...
                    <span
                      class="spinner-border spinner-border-sm align-middle ms-2"
                    ></span>
                  </span>
                </button>       
                
                <div class="block-account">
                {{ t('dontHaveAnAccount') }} <a href="/sign-up" class="link-account">{{ t('createAnAccount') }}</a>
              </div>
              </div>
    </VForm>
    <!--end::Form-->
  </div>
</div>
  <!--end::Wrapper-->
</template>

<script lang="ts">
import { computed, defineComponent, ref } from "vue";
import { ErrorMessage, Field, Form as VForm } from "vee-validate";
import { useAuthStore } from "@/stores/auth";
import * as Yup from "yup";
import Swal from "sweetalert2/dist/sweetalert2.js";
import { useI18n } from "vue-i18n";

export default defineComponent({
  name: "password-reset",
  components: {
    Field,
    VForm,
    ErrorMessage,
  },
  setup() {
    const { t } = useI18n();
    const store = useAuthStore();

    const submitButton = ref<HTMLButtonElement | null>(null);

    //Create form validation object
    const forgotPassword = computed(() => Yup.object().shape({
      email: Yup.string().email(t("emailValidation")).required(t("requiredValidation")).label(t("email")),
    }));

    //Form submit function
    const onSubmitForgotPassword = async (values: any) => {
      values = values as string;

      // eslint-disable-next-line
      submitButton.value!.disabled = true;
      // Activate loading indicator
      submitButton.value?.setAttribute("data-kt-indicator", "on");

      // dummy delay
      // Send login request
      await store.forgotPassword(values);

      const error: any[] = Object.values(store.errors);

      if (!error[0].email) {        
        Swal.fire({
          text: "Enviamos um link de redefinição de senha para o seu e-mail.",
          icon: "success",
          buttonsStyling: false,
          confirmButtonText: "Ok",
          heightAuto: false,
          customClass: {
            confirmButton: "btn fw-semobold btn-light-primary",
          },
        });
      } else {

        Swal.fire({          
          text: error[0].email as string,
          icon: "error",
          buttonsStyling: false,
          confirmButtonText: "Ops, tente novamente!",
          heightAuto: false,
          customClass: {
            confirmButton: "btn fw-semobold btn-light-danger",
          },
        });
      }

      submitButton.value?.removeAttribute("data-kt-indicator");
      // eslint-disable-next-line
        submitButton.value!.disabled = false;
    };

    return {
      onSubmitForgotPassword,
      forgotPassword,
      submitButton,
      t,
    };
  },
});
</script>
