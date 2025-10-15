<template>
  <div class="content-card-sigin">
    <div class="form-account w-form">
        <!--begin::Form-->
        <VForm
          class="form w-100 fv-plugins-bootstrap5 fv-plugins-framework"
          novalidate
          @submit="onSubmitRegister"
          id="kt_login_signup_form"
          :validation-schema="registration"
        ><h2 class="title-login">{{ t('signUp') }}</h2>
                  <div class="group-input">
                    <div class="w-100">
                      <label for="full-name" class="label">{{ t('fullName') }}</label>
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
                  </div>
                  <div class="group-input">
                    <div class="content-midle">
                      <label class="label">{{ t('country') }}</label>
                      <Multiselect 
                        v-model="optionsCountries.value" 
                        v-bind="optionsCountries" 
                        @input="setCountryCodeMultiselect"
                        class="margin-bottom-small"
                      >
                        <template v-slot:singlelabel="{ value }">
                          <div class="multiselect-single-label">
                            <span class="country-selected-text">{{ value.label }}</span>
                          </div>
                        </template>
                      </Multiselect>

                      <Field type="hidden" class="countryCodeMultiselectHidden" v-model="countryIdHidden" name="country_id"></Field>

                      <div class="fv-plugins-message-container">
                        <div class="fv-help-block">
                          <ErrorMessage name="country_id" />
                        </div>
                      </div>
                    </div>
                    <div class="content-midle" v-show="showCpfField">
                      <label for="cpf" class="label">CPF</label>
                      <Field
                        class="text-field margin-bottom-small w-input"
                        type="text"
                        placeholder=""
                        name="cpf"
                        autocomplete="off"
                        v-mask-cpf
                      />
                      <div class="fv-plugins-message-container">
                        <div class="fv-help-block">
                          <ErrorMessage name="cpf" />
                        </div>
                      </div>
                    </div>
                  <!-- </div>
                  <div class="group-input"> -->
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

                      <div class="input-group mb-3">
                        <span class="input-group-text" id="basic-addon1">
                          <img :src="selectedCountryFlag" alt="Country Flag" class="character-label-icon" v-show="selectedCountryFlag">
                        </span>
                        <Field
                          class="text-field margin-bottom-small w-input"
                          type="phone"
                          placeholder="DDD + Número"
                          name="phone"
                          autocomplete="off"
                        />
                      </div>
                      <div class="fv-plugins-message-container">
                        <div class="fv-help-block">
                          <ErrorMessage name="phone" />
                        </div>
                      </div>
                    </div>
                  <!-- </div>
                  <div class="group-input" data-kt-password-meter="true"> -->
                    <div class="content-midle">
                      <label for="password" class="label">{{ t('password') }}</label>
                      <Field
                          class="text-field margin-bottom-small w-input"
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
                    <div class="content-midle">
                      <label for="repeat-password" class="label">{{ t('repeatPassword') }}</label>
                      <Field
                        class="text-field margin-bottom-small w-input"
                        type="password"
                        placeholder=""
                        name="password_confirmation"
                        autocomplete="off"
                      />
                      <div class="fv-plugins-message-container">
                        <div class="fv-help-block">
                          <ErrorMessage name="password_confirmation"/>
                        </div>
                      </div>
                    </div>                   
                  </div>

                <!--begin::Input group-->
                  <div class="group-input" style="margin-top:10px">
                    <label class="w-checkbox checkbox-field">
                      <Field
                        class="w-checkbox-input w-checkbox-input--inputType-custom button-checkbox"
                        type="checkbox"
                        name="terms"
                        value="1"
                      />
                      <span class="checkbox-label w-form-label" for="checkbox">
                        {{ t('iAgreeWithThe') }}
                        <a href="https://docs.google.com/document/u/1/d/e/2PACX-1vSKV73d1mnx7oW4rjijRawxgt_6z5xTF9PX7_GaMtwnEf3LYUoMyhxk2v-64vzTmsNPpdHYi_L-lNWA/pub" target="_blank" class="link-account">
                          {{ t('termsOfUse') }}
                        </a>
                      </span>
                    </label>                    
                  </div>
                  <div>
                    <div class="fv-plugins-message-container">
                        <div class="fv-help-block" style="margin-top:0px">
                          <ErrorMessage name="terms"/>
                        </div>
                      </div>
                  </div>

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

                  
                  <!--end::Input group -->

                  <div class="group-submit-account">
                    <button
                    id="kt_sign_up_submit"
                    ref="submitButton"
                    type="submit"
                    class="subbmit-button w-button"
                  >
                    <span class="indicator-label">{{ t('signUpSubmitBtn') }}</span>
                    <span class="indicator-progress">
                      {{ t('pleaseWait') }}...
                      <span
                        class="spinner-border spinner-border-sm align-middle ms-2"
                      ></span>
                    </span>
                  </button>

                    <div class="block-account">
                      <div class="have-account-text">
                        {{ t('haveYouAlreadyHaveAnAccount') }}
                        <a :href="`/sign-in${guidePartUrl}`" class="link-account w-inline-block">
                          {{ t('signInFormTitle') }}
                        </a>
                      </div>
                    </div>
                  </div>

        </VForm>
        <!--end::Form-->
    </div>
  </div>
</template>

<script lang="ts">
import { computed, defineComponent, nextTick, onMounted, ref } from "vue";
import { ErrorMessage, Field, Form as VForm } from "vee-validate";
import * as Yup from "yup";
import { useCustomerStore, type Customer } from "@/stores/customer/customer";
import { useAuthStore, type User } from "@/stores/auth";
import { useRoute, useRouter } from "vue-router";
import { PasswordMeterComponent } from "@/assets/ts/components";
import Swal from "sweetalert2/dist/sweetalert2.js";
import { useDeviceName } from "@/composables/Functions";
import { useI18n } from "vue-i18n";
import Multiselect from "@vueform/multiselect";
import { useCountryStore } from "@/stores/country";

export default defineComponent({
  name: "sign-up",
  components: {
    Field,
    VForm,
    ErrorMessage,
    Multiselect
  },
  setup() {
    const { t, locale } = useI18n();
    const store = useAuthStore();
    const customerStore = useCustomerStore();
    const router = useRouter();
    const route = useRoute();
    const guideId = route.query.guide;
    const giftCardId = route.query.gift_card;
    let guidePartUrl = (guideId)?'?guide='+guideId:'';
    const deviceName = useDeviceName(); 
    const countryStore = useCountryStore();
    const showCpfField = ref(true);

    const isGiftCard = route.query.gift && route.query.gift === 'true' ? true : false;

    if (isGiftCard) {
      guidePartUrl += `&gift=true`;
    }

    if (giftCardId) {
      guidePartUrl = `?gift_card=${giftCardId}`;
    }

    const submitButton = ref<HTMLButtonElement | null>(null);

     /* Init Multiselect Countries */
     const optionsCountries = ref({
      mode: "single",
      value: [],
      options: ["Loading..."],
      searchable: true,
      createTag: false
    });
    /* End Multiselect Countries */ 
    
    const countryIdHidden = ref();
    const selectedCountry = ref();
    const selectedCountryFlag = ref();

    const setCountryCodeMultiselect = (e) => {
      if(e != null) {
        countryIdHidden.value = e;

        showCpfField.value = countryIdHidden.value == 31;

        selectedCountry.value = optionsCountries.value.options.find(country => country['value'] == e);

        selectedCountryFlag.value = selectedCountry.value.flag;

        return;
      }

      countryIdHidden.value = undefined;
    }

    const registration = computed(() => Yup.object().shape({
      name: Yup.string().required(t("requiredValidation")).label(t("name")),
      country_id: Yup.string().required(t("customRequiredValidation", { field: t("country") })).label(t("country")),
      cpf: Yup.string().when('country_id', {
        is: country_id => country_id == 31,
        then: Yup.string().required(t("requiredValidation")).label("CPF"),
      }),
      phone: Yup.string().required(t("requiredValidation")).label(t("phone")),
      email: Yup.string().required(t("requiredValidation")).email(t("emailValidation")).label(t("email")),
      password: Yup.string().required(t("requiredValidation")).label(t("password")),
      password_confirmation: Yup.string()
        .required(t("requiredValidation"))
        .oneOf([Yup.ref("password"), null], t("passwordsMustMatchValidation"))
        .label(t("confirmPassword")),
      terms: Yup.number().required(t("requiredValidation")).label("Termos"),
    }));

    onMounted(async () => {     

      nextTick(() => {
        PasswordMeterComponent.bootstrap();
      });

      const { data: countries } = await countryStore.getAllCountries();

      optionsCountries.value.options = countries.map(country => ({ 
        value: country.countryId, 
        label: country.countryName,
        flag: country.countryFlag
      }));
    });

    const onSubmitRegister = async (values: any) => {
      values = values as Customer;     

      // eslint-disable-next-line
      submitButton.value!.disabled = true;

      // Activate indicator
      submitButton.value?.setAttribute("data-kt-indicator", "on");

      // Add lang
      values.lang = locale.value;

      // Send login request
      let customer = await customerStore.createCustomer(values);

      const error = Object.values(customerStore.errors);

       if (error.length == 0) {        
        const login = await store.login(values);
          if(customer.id && guideId!='' && login.payment_link){
            document.location = login.payment_link;
          }else{
            Swal.fire({
              text: "Registrado com sucesso!",
              icon: "success",
              buttonsStyling: false,
              confirmButtonText: "Ok",
              heightAuto: false,
              customClass: {
                confirmButton: "btn fw-semobold btn-light-primary",
              },
            }).then(function () {
                // router.push({ name: "dashboard_2" });

                const { href } = router.resolve({ name: "dashboard_2" });
                
                if (login.gift_card_redeemed) {
                  document.location = `${href}?gift_card_redeemed=true`;
                  return;
                }

                document.location = href;
            });
        }        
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
      registration,
      onSubmitRegister,
      submitButton,
      isGiftCard,
      giftCardId,
      guideId,
      guidePartUrl,
      deviceName,
      t,
      countryIdHidden,
      setCountryCodeMultiselect,
      optionsCountries,
      showCpfField,
      selectedCountryFlag
    };
  },
});
</script>

<style lang="scss">
.multiselect-input {
  min-height: 48px;
  border: 1px solid #cccccc;
  border-radius: 8px;
}
</style>

<style scoped>
.w-100 {
  width: 100%;
}
.character-label-icon {
  max-height: 16px;
  max-width: 24px;
}
.multiselect-single-label {
  width: 100%;
}
</style>