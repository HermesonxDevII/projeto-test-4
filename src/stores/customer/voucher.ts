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

export interface SearchVoucher { 
  voucherId:string;
  companyId:string;
  voucherCompany?: {
    business_name?:string;
    id?:string;
  }
  voucherTitle: string;
  voucherDescription:string;
  voucherIsAvailable: boolean; 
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
  guideTitle: string;
  orderId: string;
  orderValidationCode: string;
  _totalGuides?:string;
  _totalUsedVouchers?:string;
}

export interface ExploreGuideVoucher { 
  voucherId:string;
  companyId:string;
  voucherCompany?: {
    business_name?:string;
    id?:string;
  };
  voucherCompanyName: string;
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

function getVoucherUsableInfo(voucherId, customerId, guideId) {
  return ApiService.get(`v1/customer/vouchers/customer_voucher/${voucherId}/${customerId}/${guideId}`)
  .then(({ data }) => {        
    return data;
  }).catch(({ response }) => {
      setError(response.data.errors);        
    });
}

function getVoucherById(voucherId) {
    return ApiService.get("v1/customer/vouchers/" + voucherId)
    .then(({ data }) => {        
      return data;
    }).catch(({ response }) => {
        setError(response.data.errors);        
      });
  }

  function filterVouchersByOrderId(orderId, data) {
    return ApiService.query(`v1/customer/orders/${orderId}/vouchers`, { params: data })
      .then(({ data }) => {
        return data;
      }).catch(({ response }) => {
        setError(response.data.errors);
      });
  }

  function filterVouchersByGuideId(guideId, data) {
    return ApiService.query(`v1/customer/guides/${guideId}/vouchers`, { params: data })
      .then(({ data }) => {
        return data;
      }).catch(({ response }) => {
        setError(response.data.errors);
      });
  }

  function searchVouchers(data) {
    return ApiService.query(`v1/customer/search_vouchers`, { params: data })
      .then(({ data }) => {
        return data;
      }).catch(({ response }) => {
        setError(response.data.errors);
      });
  }

  function getComplaintTopics() {
    return ApiService.get("v1/customer/complaint_topics")
      .then(({ data }) => {        
        return data;
      }).catch(({ response }) => {
        setError(response.data.errors);        
      });
  }

  function sendComplaint(data) {
    return ApiService.post("v1/customer/send_complaint", data)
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
    getVoucherById,
    getVoucherUsableInfo,
    filterVouchersByOrderId,
    filterVouchersByGuideId,
    searchVouchers,
    getComplaintTopics,
    sendComplaint
  };
});
