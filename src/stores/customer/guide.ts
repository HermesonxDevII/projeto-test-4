import { ref } from "vue";
import { defineStore } from "pinia";
import ApiService from "@/core/services/ApiService";

export interface Guide {
  guideId:string;
  guideTitle?: string;
  guideDescription:string;
  guideValidity:string;
  guidePartner:
    {
      partnerId:String;
      partnerUserId?:String;
      partnerName:String;
    }
  ;
  guideUrl:string;  
  guidethumbImage?:string;
  guideImage?:string;
  guidePaymentLink:string;
  guideCreatedAt:string;
  guideCategories: [
    {
      categoryId:string;
      categoryName:string;
    }
  ];
  guidePrice?:number;
  guideVouchers: [
    {
      id?:string;
      voucherId: string,
      voucherTitle: string
    }
  ],
  _companies:number;
  guideCurrency: {
    currencyId: string;
    currencyName: string;
    currencyCode: string;
  }
}

export const useGuideStore = defineStore("guide", () => {
  const errors = ref({});
  function setError(error: any) {
    errors.value = { ...error };
  }

  function getGuides(data = {}) {
    return ApiService.query("v1/customer/explore_guides", { params: data })
      .then(({ data }) => {        
        return data;
      }).catch(({ response }) => {
        setError(response.data.errors);        
      });
  }

  function getGuideById(guideId) {
    return ApiService.get("v1/customer/explore_guides/" + guideId)
      .then(({ data }) => {        
        return data;
      }).catch(({ response }) => {
        setError(response.data.errors);        
      });
  }

  return {
    errors,
    getGuides,
    getGuideById
  };
});
