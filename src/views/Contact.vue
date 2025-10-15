<template>
  <div class="content-card-sigin">
    <div class="form-account w-form">
        <!--begin::Form-->
        <VForm
          class="form w-100 fv-plugins-bootstrap5 fv-plugins-framework"
          novalidate
          @submit="onSubmitRegister"
          id="kt_login_signup_form"
          :validation-schema="sendContact"
        ><h2 class="title-login">{{ t('contact') }}</h2>
        <div class="fv-row mb-10">
                      <label for="full-name" class="label">{{ t('name') }}</label>
                      <Field
                        class="text-field margin-bottom-small w-input"
                        type="text"
                        placeholder=""
                        name="name"
                        autocomplete="off"
                      />
                      <div class="fv-plugins-message-container">
                        <div class="fv-help-block">
                          <ErrorMessage name="name" />
                        </div>
                      </div>                   
                  </div>
                  <div class="group-input">
                    <div class="content-midle">
                      <label for="email-signin" class="label">{{ t('email') }}</label>
                      <Field
                        class="text-field margin-bottom-small w-input"
                        type="email"
                        placeholder=""
                        name="email"
                        autocomplete="off"
                      />
                      <div class="fv-plugins-message-container">
                        <div class="fv-help-block">
                          <ErrorMessage name="email" />
                        </div>
                      </div>
                    </div>
                    <div class="content-midle">
                      <label for="phone" class="label">{{ t('cellPhone') }}</label>
                      <Field
                        class="text-field margin-bottom-small w-input"
                        type="phone"
                        placeholder="DDD + Número"
                        name="cellphone"
                        autocomplete="off"
                        v-mask-phone.br
                      />
                      <div class="fv-plugins-message-container">
                        <div class="fv-help-block">
                          <ErrorMessage name="cellphone" />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div class="fv-row mb-10">
                      <label for="description" class="label">{{ t('description') }}</label>
                      <Field
                        class="text-field margin-bottom-small w-input"
                        type="text"
                        placeholder=""
                        name="message"
                        autocomplete="off"
                        as="textarea"
                      />
                      <div class="fv-plugins-message-container">
                        <div class="fv-help-block">
                          <ErrorMessage name="message" />
                        </div>
                      </div>                   
                  </div>

                  <Field
              type="hidden"
              name="device_name"
              autocomplete="off"
              :value="deviceName"
            />

                  

                  
                  <!--end::Input group -->

                  <div class="group-submit-account">
                    <button
                    id="kt_sign_up_submit"
                    ref="submitButton"
                    type="submit"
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

        </VForm>
        <!--end::Form-->
    </div>
  </div>
</template>

<script lang="ts">
import { computed, defineComponent, ref } from "vue";
import { ErrorMessage, Field, Form as VForm } from "vee-validate";
import * as Yup from "yup";
import { useFormContactStore} from "@/stores/formContact";
import Swal from "sweetalert2/dist/sweetalert2.js";
import { useDeviceName } from "@/composables/Functions";
import { useI18n } from "vue-i18n";

export default defineComponent({
  name: "sign-up",
  components: {
    Field,
    VForm,
    ErrorMessage,
  },
  setup() {
    const { t, locale } = useI18n();
    const contactStore = useFormContactStore();
    const deviceName = useDeviceName(); 
    const submitButton = ref<HTMLButtonElement | null>(null);
    const SITE_URL = import.meta.env.VITE_APP_SITE_URL;

    const sendContact = computed(() => Yup.object().shape({
      name: Yup.string().required(t("requiredValidation")).label(t("name")),
      cellphone: Yup.string().required(t("requiredValidation")).label(t("cellphone")),
      email: Yup.string().required(t("requiredValidation")).email(t("emailValidation")).label(t("email")),
      message: Yup.string().required(t("requiredValidation")).label(t("message")),
    }));

    const onSubmitRegister = async (values: any) => {
      submitButton.value!.disabled = true;
      submitButton.value?.setAttribute("data-kt-indicator", "on");
      values.lang = locale.value;
      await contactStore.sendMessage(values);
      const error = Object.values(contactStore.errors);

      if (error.length==0) {
        document.dispatchEvent(new Event('successContact'));

        Swal.fire({
          text: "Formulário enviado com sucesso!",
          icon: "success",
          buttonsStyling: false,
          confirmButtonText: "Ok",
          heightAuto: false,
          customClass: {
            confirmButton: "btn fw-semobold btn-light-primary",
          },
        }).then(function () {
          document.location = SITE_URL;
        });      
      } else {
        Swal.fire({
          text: error[0] as string,
          icon: "error",
          buttonsStyling: false,
          confirmButtonText: "Erro!",
          heightAuto: false,
          customClass: {
            confirmButton: "btn fw-semobold btn-light-danger",
          },
        });

        submitButton.value?.removeAttribute("data-kt-indicator");
        // eslint-disable-next-line
        submitButton.value!.disabled = false;
      }
    };

    return {
      sendContact,
      onSubmitRegister,
      submitButton,
      deviceName,
      t,
    };
  },
});
</script>
