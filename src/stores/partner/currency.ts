import { ref } from "vue";
import { defineStore } from "pinia";
import ApiService from "@/core/services/ApiService";

export interface Currency {
  currencyId: String;
  currencyName: String;
  currencyCode: String;
}

export const useCurrencyStore = defineStore("currency", () => {
  const errors = ref({});

  function setError(error: any) {
    errors.value = { ...error };
  }

  function currencies() {
    return ApiService.get("v1/partner/currencies")
      .then(({ data }) => {
        return data;
      }).catch(({ response }) => {
        setError(response.data.errors);
      });
  }

  return {
    errors,
    currencies,
  };
});
