import { ref } from "vue";
import { defineStore } from "pinia";
import ApiService from "@/core/services/ApiService";

export interface Voucher { 
  voucherId:string;
  companyId:string;
  voucherCompany?: {
    business_name?:string;
    id?:string;
  }
  voucherTitle: string;
  voucherDescription:string; 
  voucherPeriods: [
    {
      id?:string;
      voucher_id:string;
      start_time:string;
      final_time:string;
      days_week:string;
      label?:string;
      created_at?:string;
      updated_at?:string;
    }
  ];
  _totalGuides?:string;
  _totalUsedVouchers?:string;
}

export const useVoucherStore = defineStore("voucher", () => {
  const errors = ref({});

  function setError(error: any) {
    errors.value = { ...error };
  }

  function createVoucher(data) {
    return ApiService.post("v1/partner/vouchers", data)
      .then(({ data }) => {
        setError([]);      
        return data;
      })
      .catch(({ response }) => {
        setError(response.data.errors);
      });
  }

  function getAllVouchers() {
      return ApiService.get("v1/partner/vouchers/")
      .then(({ data }) => {        
        return data;
      }).catch(({ response }) => {
          setError(response.data.errors);        
        });
  }

  function getVouchersByCompanyId(ids) {
    return ApiService.get("v1/partner/vouchers/companies/" + ids)
    .then(({ data }) => {        
      return data;
    }).catch(({ response }) => {
        setError(response.data.errors);        
      });
  }

  function getVoucherUsableInfo(voucherId, customerId, guideId) {
    return ApiService.get(`v1/partner/vouchers/customer_voucher/${voucherId}/${customerId}/${guideId}`)
    .then(({ data }) => {        
      return data;
    }).catch(({ response }) => {
        setError(response.data.errors);        
      });
  }

  function getVouchersByCompanySegmentId(ids) {
    return ApiService.get("v1/partner/vouchers/company_segments/" + ids)
    .then(({ data }) => {        
      return data;
    }).catch(({ response }) => {
        setError(response.data.errors);        
      });
  }

  function getVoucherById(voucherId) {
    return ApiService.get("v1/partner/vouchers/" + voucherId)
    .then(({ data }) => {        
      return data;
    }).catch(({ response }) => {
      if (response.data.status == 404) {
        document.location = '/404';
      }

      setError(response.data.errors);
    });
  }

  function updateVoucher(voucherId, data) {
    return ApiService.put("v1/partner/vouchers/" + voucherId, data)
      .then(({ data }) => {
        setError([]);      
        return data;
      })
      .catch(({ response }) => {
        setError(response.data.errors);
      });
  }

  function deleteVoucher(voucherId) {
    return ApiService.delete("v1/partner/vouchers/" + voucherId)
      .then(({ data }) => {
        setError([]);     
        return data;
      })
      .catch(({ response }) => {
        return response.data;
      });
  }

  function getVoucherImages(voucherId) {
    return ApiService.get("v1/partner/vouchers/" + voucherId + "/images")
      .then(({ data }) => {
        setError([]);
        return data;
      })
      .catch(({ response }) => {
        setError(response.data.errors);        
      });
  }

  function deleteVoucherImage(voucherId, imageId) {
    return ApiService.delete("v1/partner/vouchers/" + voucherId + "/images/" +imageId)
      .then(({ data }) => {
        setError([]);
        console.log(data)
        return data;
      })
      .catch(({ response }) => {
        setError(response.data.errors);        
      });
  }

  function addVoucherImage(voucherId, data) {
    return ApiService.post("v1/admin/vouchers/" + voucherId + "/images", data)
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
    getAllVouchers,
    getVoucherById,
    deleteVoucher,
    getVouchersByCompanyId,
    createVoucher,
    updateVoucher,
    getVouchersByCompanySegmentId,
    getVoucherUsableInfo,
    getVoucherImages,
    deleteVoucherImage,
    addVoucherImage
  };
});
