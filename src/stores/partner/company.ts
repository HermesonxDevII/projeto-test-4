import { ref } from "vue";
import { defineStore } from "pinia";
import ApiService from "@/core/services/ApiService";

export interface Company {
  voucherId:String;
  companyId:string;
  companyBusinessName?: string;
  companyResponsible:string;
  companyEmail:string;
  companyCnpj?:string;
  companyPhone:string;
  companyImage:string;
  companyAddresses: [
    {
      companyAddressId:string;
      companyAddressLine1:string;
      companyAddressLine2?:string;
      companyNeighborhood?:string;
      companyNumber?:string;
      companyComplement:string;
      companyState?:string;
      companyCity:string;
      companyZipcode:string;
    }
  ];
  companySegments: [
    {
      segmentName:string;
      value:string;
    }
  ];
  companyVouchers: [
    {
      voucherId: string,
      voucherTitle: string,
      voucherDescription: string,
      voucherCreatedAt: string,
      _totalGuides: string,
      _totalUsedVouchers: string,
      _totalVoucherPurchased: string
    }
  ]
}

export const useCompanyStore = defineStore("company", () => {
  const errors = ref({});

  function setError(error: any) {
    errors.value = { ...error };
  }

  function getAllCompanies() {
    return ApiService.get("v1/partner/companies/")
      .then(({ data }) => {        
        return data;
      }).catch(({ response }) => {
        setError(response.data.errors);
      });
  }

  return {
    errors,
    getAllCompanies,
  };
});
