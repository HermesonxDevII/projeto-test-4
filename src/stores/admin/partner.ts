import { ref } from "vue";
import { defineStore } from "pinia";
import ApiService from "@/core/services/ApiService";

export const usePartnerStore = defineStore("partner", () => {
  const errors = ref({});

  function setError(error: any) {
    errors.value = { ...error };
  }

function createPartner(data) {
    return ApiService.post("v1/admin/partners", data)
      .then(({ data }) => {
        setError([]);
        if(data.partner.partnerId)
        return data;
      })
      .catch(({ response }) => {
        setError(response.data.errors);        
      });
  }

  function getAllPartners() {
    return ApiService.get("v1/admin/partners")
    .then(({ data }) => {
        return data;
    }).catch(({ response }) => {
        setError(response.data.errors);        
      });
  }

  return {
    errors,
    createPartner,
    getAllPartners,
  };
});
