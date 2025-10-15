import { ref } from "vue";
import { defineStore } from "pinia";
import ApiService from "@/core/services/ApiService";

export interface Guide {
  guideId:string;
  guideTitle?: string;
  statusGuide?: string;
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
  }
}

export const useGuideStore = defineStore("guide", () => {
  const errors = ref({});
  function setError(error: any) {
    errors.value = { ...error };
  }

function createGuide(data) {
  return ApiService.post("v1/admin/guides", data)
    .then(({ data }) => {
      setError([]);      
      return data;
    })
    .catch(({ response }) => {
      setError(response.data.errors);
    });
}

function getAllGuides(page = 1, perPage = 10) {
  return ApiService.query("v1/admin/guides/", { params: { 
      page, 
      'per_page': perPage 
    }}).then(({ data }) => {        
      return data;
    }).catch(({ response }) => {
      setError(response.data.errors);
    });
}

function getGuideById(guideId) {
    return ApiService.get("v1/admin/guides/" + guideId)
    .then(({ data }) => {        
      return data;
    }).catch(({ response }) => {
        setError(response.data.errors);        
      });
  }

  function updateGuide(guideId, data) {
    return ApiService.put("v1/admin/guides/" + guideId, data)
      .then(({ data }) => {
        setError([]);      
        return data;
      })
      .catch(({ response }) => {
        setError(response.data.errors);
      });
  }

  function updateStatusGuides(status, guideIds) {
    return ApiService.put("v1/admin/guides/update-status", {
      status: status,
      guide_ids: guideIds
    })
      .then(({ data }) => {
        setError([]);
        return data;
      })
      .catch(({ response }) => {
        setError(response.data.errors);
      });
  }  

  function deleteGuide(guideId) {
    return ApiService.delete("v1/admin/guides/" + guideId)
      .then(({ data }) => {
        setError([]);     
        return data;
      })
      .catch(({ response }) => {
        return response.data;
      });
  }

  function removeThumbImageGuide(guideId) {
    return ApiService.delete("v1/admin/guides/thumb/" + guideId)
      .then(({ data }) => {
        setError([]);
        return data;
      })
      .catch(({ response }) => {
        setError(response.data.errors);        
      });
  }

  function removeImageGuide(guideId) {
    return ApiService.delete("v1/admin/guides/photo/" + guideId)
      .then(({ data }) => {
        setError([]);
        return data;
      })
      .catch(({ response }) => {
        setError(response.data.errors);        
      });
  }

  function removePartnerImageGuide(guideId) {
    return ApiService.delete("v1/admin/guides/partner_image/" + guideId)
      .then(({ data }) => {
        setError([]);
        return data;
      })
      .catch(({ response }) => {
        setError(response.data.errors);        
      });
  }

  function getImageGuide(guideId, data) {
    return ApiService.post("v1/admin/guides/photo/" + guideId, data)
      .then(({ data }) => {
        setError([]);
        return data;
      })
      .catch(({ response }) => {
        setError(response.data.errors);        
      });
  }

  function getThumbGuide(guideId, data) {
    return ApiService.post("v1/admin/guides/thumb/" + guideId, data)
      .then(({ data }) => {
        setError([]);
        return data;
      })
      .catch(({ response }) => {
        setError(response.data.errors);        
      });
  }

  function getPartnerImageGuide(guideId, data) {
    return ApiService.post("v1/admin/guides/partner_image/" + guideId, data)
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
    getThumbGuide,
    getPartnerImageGuide,
    updateStatusGuides
  };
});
