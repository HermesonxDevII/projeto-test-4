import { ref } from "vue";
import { defineStore } from "pinia";
import ApiService from "@/core/services/ApiService";

export interface Guide {
    guideId:string;
    guideTitle?: string;
    _usedVouchersVsTotalVouchers: string;
  }

export const useGuideStore = defineStore("guide", () => {
  const errors = ref({});
  function setError(error: any) {
    errors.value = { ...error };
  }

function getAllGuidesByCompany() {
  return ApiService.get(`v1/company/guides/`)
  .then(({ data }) => {        
    return data;
  }).catch(({ response }) => {
      setError(response.data.errors);        
    });
}

function getOrderVouchersByGuideId(id) {
    return ApiService.get(`v1/company/guides/${id}`)
    .then(({ data }) => {        
      return data;
    }).catch(({ response }) => {
        setError(response.data.errors);        
      });
  }

  return {
    errors,
    getAllGuidesByCompany,
    getOrderVouchersByGuideId
  };
});
