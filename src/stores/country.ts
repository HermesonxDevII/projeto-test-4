import { ref } from "vue";
import { defineStore } from "pinia";
import ApiService from "@/core/services/ApiService";

export const useCountryStore = defineStore("country", () => {
  const errors = ref({});

  function setError(error: any) {
    errors.value = { ...error };
  }

  function getAllCountries() {
    return ApiService.get("v1/countries")
      .then(({ data }) => {
        return data;
      }).catch(({ response }) => {
        setError(response.data.errors);        
      });
  }

  return {
    getAllCountries,
    errors,
  };
});