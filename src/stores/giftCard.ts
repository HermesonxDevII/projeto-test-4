import { ref } from "vue";
import { defineStore } from "pinia";
import ApiService from "@/core/services/ApiService";

export const useGiftCardStore = defineStore("giftCard", () => {
  const errors = ref({});

  function setError(error: any) {
    errors.value = { ...error };
  }

  function validate(code: string) {
    return ApiService.get("v1/gift_cards/validate_code/" + code)
      .then(({ data }) => {
        return data;
      }).catch(({ response }) => {
        setError(response.data.errors);        
      });
  }

  return {
    validate,
    errors,
  };
});