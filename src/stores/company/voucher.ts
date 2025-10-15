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

function getAllVouchers() {
    return ApiService.get("v1/company/vouchers")
    .then(({ data }) => {        
      return data;
    }).catch(({ response }) => {
        setError(response.data.errors);        
      });
}

function getVoucherById(voucherId) {
  return ApiService.get("v1/company/vouchers/" + voucherId)
  .then(({ data }) => {        
    return data;
  }).catch(({ response }) => {
      setError(response.data.errors);        
    });
}

function getVoucherUsableInfo(voucherId, customerId, guideId) {
  return ApiService.get(`v1/company/vouchers/customer_voucher/${voucherId}/${customerId}/${guideId}`)
  .then(({ data }) => {        
    return data;
  }).catch(({ response }) => {
      setError(response.data.errors);        
    });
}

function getVouchersUsedMyCompany() {
  return ApiService.get(`v1/company/vouchers/used/my_company`)
  .then(({ data }) => {        
    return data;
  }).catch(({ response }) => {
      setError(response.data.errors);        
    });
}

function exportUsedVouchers() {
  return ApiService.get(`v1/company/vouchers/used/my_company_export`)
  .then(({ data }) => {        
    return data;
  }).catch(({ response }) => {
      setError(response.data.errors);        
    });
}

function getVouchersByValidationCode(code) {
  return ApiService.get(`v1/company/vouchers/validation_code/${code}`)
  .then(({ data }) => {        
    return data;
  }).catch(({ response }) => {
      setError(response.data.errors);        
    });
}

function validate(orderId,guideId, customerId, voucherId) {
  return ApiService.get(`v1/company/vouchers/validate/${orderId}/${guideId}/${customerId}/${voucherId}`)
  .then(({ data }) => {        
    return data;
  }).catch(({ response }) => {
      setError(response.data.errors);        
    });
}

  return {
    errors,
    getAllVouchers,
    getVoucherById,
    getVoucherUsableInfo,
    getVouchersUsedMyCompany,
    exportUsedVouchers,
    getVouchersByValidationCode,
    validate
  };
});
