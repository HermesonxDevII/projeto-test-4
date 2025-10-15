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
  guidePartnerImage?:string;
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
  ];
  guideCurrency: {
    currencyId: string;
    currencyName: string;
    currencyCode: string;
  },
  _createdByPartner?: boolean;
}

export const useGuideStore = defineStore("guide", () => {
  const errors = ref({});

  function setError(error: any) {
    errors.value = { ...error };
  }

  function createGuide(data) {
    return ApiService.post("v1/partner/guides", data)
      .then(({ data }) => {
        setError([]);      
        return data;
      })
      .catch(({ response }) => {
        setError(response.data.errors);
      });
  }

  function getAllGuides(page = 1, perPage = 10) {
    return ApiService.query("v1/partner/guides/", { params: { 
        page, 
        'per_page': perPage 
      }}).then(({ data }) => {        
        return data;
      }).catch(({ response }) => {
        setError(response.data.errors);
      });
  }

  function getGuideById(guideId) {
    return ApiService.get("v1/partner/guides/" + guideId)
    .then(({ data }) => {        
      return data;
    }).catch(({ response }) => {
        if (response.data.status == 404) {
          document.location = '/404';
        }

        setError(response.data.errors);        
      });
  }

  function updateGuide(guideId, data) {
    return ApiService.put("v1/partner/guides/" + guideId, data)
      .then(({ data }) => {
        setError([]);      
        return data;
      })
      .catch(({ response }) => {
        setError(response.data.errors);
      });
  }

  function deleteGuide(guideId) {
    return ApiService.delete("v1/partner/guides/" + guideId)
      .then(({ data }) => {
        setError([]);     
        return data;
      })
      .catch(({ response }) => {
        return response.data;
      });
  }

  function removeThumbImageGuide(guideId) {
    console.log('dsad')
    return ApiService.delete("v1/partner/guides/thumb/" + guideId)
      .then(({ data }) => {
        setError([]);
        return data;
      })
      .catch(({ response }) => {
        setError(response.data.errors);        
      });
  }

  function removeImageGuide(guideId) {
    return ApiService.delete("v1/partner/guides/photo/" + guideId)
      .then(({ data }) => {
        setError([]);
        return data;
      })
      .catch(({ response }) => {
        setError(response.data.errors);        
      });
  }

  function removePartnerImageGuide(guideId) {
    console.log('dsad')
    return ApiService.delete("v1/partner/guides/partner_image/" + guideId)
      .then(({ data }) => {
        setError([]);
        return data;
      })
      .catch(({ response }) => {
        setError(response.data.errors);        
      });
  }

  function getImageGuide(guideId, data) {
    return ApiService.post("v1/partner/guides/photo/" + guideId, data)
      .then(({ data }) => {
        setError([]);
        return data;
      })
      .catch(({ response }) => {
        setError(response.data.errors);        
      });
  }

  function getThumbGuide(guideId, data) {
    return ApiService.post("v1/partner/guides/thumb/" + guideId, data)
      .then(({ data }) => {
        setError([]);
        return data;
      })
      .catch(({ response }) => {
        setError(response.data.errors);        
      });
  }

  return {
    errors,
    getAllGuides,
    getGuideById,
    deleteGuide,
    createGuide,
    updateGuide,
    removeThumbImageGuide,
    removeImageGuide,
    removePartnerImageGuide,
    getImageGuide,
    getThumbGuide
  };
});
