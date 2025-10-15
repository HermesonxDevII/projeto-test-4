<template>

  <div class="content-card-login gift-redeem">
    <div class="form-account w-form">
      <VForm
        class="form w-100 fv-plugins-bootstrap5 fv-plugins-framework"
        @submit="onSubmitRedeemGift"
        id="kt_login_password_reset_form"
        :validation-schema="giftCardRedeem"
      >
        <h2 class="title-login">{{ t('redeemYourGift') }}</h2>
        <label for="code" class="label">{{ t('redeemGiftCardLabel') }}</label>              
        <Field
          class="text-field margin-bottom-small w-input"
          type="text"
          name="code"
          autocomplete="off"
          maxlength="29"
          data-name="Code" 
          id="code"
          v-mask="'00000-00000-00000-00000-00000'"
          @keyup="invalidCode = false"
        />
        <div class="fv-plugins-message-container">
          <div class="fv-help-block">
            <span role="alert" v-if="invalidCode">{{ t('expiredOrUsedCodeValidation') }}</span>
            <ErrorMessage name="code" />
          </div>
        </div>
              
        <div class="group-submit-account">
          <button
            type="submit"
            ref="submitButton"
            id="kt_password_reset_submit"
            class="subbmit-button redeem-submit-button w-button"
          >
            <span class="indicator-label">{{ t('redeemGiftCardButton') }}</span>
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
  <!--end::Wrapper-->
</template>

<script lang="ts">
import { computed, defineComponent, ref } from "vue";
import { ErrorMessage, Field, Form as VForm } from "vee-validate";
import { useGiftCardStore } from "@/stores/giftCard";
import * as Yup from "yup";
import Swal from "sweetalert2/dist/sweetalert2.js";
import { useI18n } from "vue-i18n";
import { useRouter } from "vue-router";

export default defineComponent({
  name: "gift-card-redeem",
  components: {
    Field,
    VForm,
    ErrorMessage,
  },
  setup() {
    const { t } = useI18n();
    const giftCardStore = useGiftCardStore();
    const router = useRouter();
    const invalidCode = ref(false);

    const submitButton = ref<HTMLButtonElement | null>(null);

    //Create form validation object
    const giftCardRedeem = computed(() => Yup.object().shape({
      code: Yup.string().required(t("requiredValidation")).length(29, t('invalidCodeValidation')).label(t("redeemGiftCardCode")),
    }));

    //Form submit function
    const onSubmitRedeemGift = async (values: any) => {
      values = values as string;

      // eslint-disable-next-line
      submitButton.value!.disabled = true;
      // Activate loading indicator
      submitButton.value?.setAttribute("data-kt-indicator", "on");

      // dummy delay
      // Send verification request
      let giftCard = await giftCardStore.validate(values.code);

      const error: any[] = Object.values(giftCardStore.errors);
      invalidCode.value = false;

      if (error.length === 0) {        
        if (giftCard.gift_card_id) {
          const { href } = router.resolve({ 
            name: "sign-up"
          });

          document.location = `${href}?gift_card=${giftCard.gift_card_id}`;
        } else {
          invalidCode.value = true;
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
          giftCardStore.errors = {};
        });
      }

      submitButton.value?.removeAttribute("data-kt-indicator");
      // eslint-disable-next-line
      submitButton.value!.disabled = false;
    };

    return {
      onSubmitRedeemGift,
      giftCardRedeem,
      invalidCode,
      submitButton,
      t,
    };
  },
});
</script>
