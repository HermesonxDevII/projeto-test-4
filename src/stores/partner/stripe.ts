import { ref } from "vue";
import { defineStore } from "pinia";
import ApiService from "@/core/services/ApiService";

export const useStripeStore = defineStore("stripe", () => {
  const errors = ref({});

  function setError(error: any) {
    errors.value = { ...error };
  }

  function getAccountOnboardingLink() {
    return ApiService.get("v1/partner/stripe/account_onboarding_link")
      .then(({ data }) => {        
        return data;
      }).catch(({ response }) => {
        setError(response.data.errors);        
      });
  }

  return {
    errors,
    getAccountOnboardingLink
  };
});