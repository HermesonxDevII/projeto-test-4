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

        <h2 class="title-login">{{ t('signInFormTitle') }}</h2>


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
            <!--begin::Wrapper-->
            <div class="d-flex flex-stack mb-2">
              <!--begin::Label-->
              <label class="label">{{ t('password') }}</label>         
              <!--end::Label-->         
            </div>
            <!--end::Wrapper-->

            <!--begin::Input-->
            <Field
              tabindex="2"
              class="text-field w-input"
              type="password"
              name="password"
              autocomplete="off"
            />

            <!--begin::Link-->
            <a href="/forgot-password" class="link-account w-inline-block">
              <div class="text-forgot-password">{{ t('forgotPassword') }}</div>
            </a>
              <!--end::Link-->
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
              :value="deviceName"
            />

            <Field
              type="hidden"
              name="guideId"
              v-model="guideId"
            />

            <Field
              type="hidden"
              name="isGiftCard"
              v-model="isGiftCard"
            />

            <Field
              type="hidden"
              name="giftCardId"
              v-model="giftCardId"
            />
            <!--end::Input-->
          </div>
          <!--end::Input group-->

          <div class="group-submit-account">
            <!--begin::Submit button-->
            <button
              tabindex="3"
              type="submit"
              ref="submitButton"
              id="kt_sign_in_submit"
              class="subbmit-button w-button"
            >
              <span class="indicator-label">{{ t('signInSubmitBtn') }}</span>

              <span class="indicator-progress">
                {{ t('pleaseWait') }}...
                <span
                  class="spinner-border spinner-border-sm align-middle ms-2"
                ></span>
              </span>
            </button>
            <!--end::Submit button--> 
              <div class="block-account">
                <div>
                  {{ t('dontHaveAnAccount') }} 
                  <a :href="`/sign-up${guidePartUrl}`" class="link-account w-inline-block">
                    {{ t('createAnAccount') }} 
                  </a>
                </div>
              </div>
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
import { useRouter, useRoute } from "vue-router";
import Swal from "sweetalert2/dist/sweetalert2.js";
import { useDeviceName } from "@/composables/Functions";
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
    const guideId = route.query.guide;
    const giftCardId = route.query.gift_card;
    let guidePartUrl = (guideId)?'?guide='+guideId:'';
    const submitButton = ref<HTMLButtonElement | null>(null);
    const deviceName = useDeviceName();

    const isGiftCard = route.query.gift && route.query.gift === 'true' ? true : false;

    if (isGiftCard) {
      guidePartUrl += `&gift=true`;
    }

    if (giftCardId) {
      guidePartUrl = `?gift_card=${giftCardId}`;
    }

    //Create form validation object
    const login = computed(() => Yup.object().shape({
      email: Yup.string().email(t("emailValidation")).required(t("requiredValidation")).label(t("email")),
      password: Yup.string().min(4, t("minStringValidation", { field: t("password"), min: 4 })).required(t("requiredValidation")).label(t("password")),      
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
      let customer = await store.login(values);
      const error = Object.values(store.errors);

      if (error.length === 0) {
        if(customer.payment_link && guideId!='' && store.getUserInfo().userRoleId == 2){
            document.location = customer.payment_link;
        } else{
          const { href } = router.resolve({ 
            name: `dashboard_${store.getUserInfo().userRoleId}`
          });
          
          if (customer.gift_card_redeemed) {
            document.location = `${href}?gift_card_redeemed=true`;
            return;
          }

          document.location = href;
        }        
      } else {
        Swal.fire({
          text: error[0] as string,
          icon: "error",
          buttonsStyling: false,
          confirmButtonText: "Ocorreu um erro inesperado, tente novamente!",
          heightAuto: false,
          customClass: {
            confirmButton: "btn fw-semobold btn-light-danger",
          },
        }).then(() => {
          store.errors = {};
        });

        //Deactivate indicator
        submitButton.value?.removeAttribute("data-kt-indicator");
        // eslint-disable-next-line
        submitButton.value!.disabled = false;
      }
    };

    return {
      onSubmitLogin,
      login,
      submitButton,
      guideId,
      giftCardId,
      isGiftCard,
      guidePartUrl,
      deviceName,
      t,
    };
  },
});
</script>
