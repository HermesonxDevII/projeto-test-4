import { ref } from "vue";
import { defineStore } from "pinia";
import ApiService from "@/core/services/ApiService";

export interface Company {
  voucherId:String;
  companyId:string;
  companyBusinessName?: string;
  companyResponsible:string;
  companyEmail:string;
  companyCnpj:string;
  companyCountry: {
    countryId: string;
    countryName: string;
    countryCode: string;
    countryFlag: string;
  };
  companyPhone:string;
  companyImage:string;
  companyReservationPhone:string;
  companyReservationInfo:string;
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

function getAllCompanies(id="") {
    return ApiService.get("v1/admin/companies/"+id)
    .then(({ data }) => {        
      return data;
    }).catch(({ response }) => {
        setError(response.data.errors);        
      });
}

function createCompany(data) {
    return ApiService.post("v1/admin/companies", data)
      .then(({ data }) => {
        setError([]);      
        return data;
      })
      .catch(({ response }) => {
        setError(response.data.errors);
      });
  }

  function updateCompany(companyId, data) {
    return ApiService.put("v1/admin/companies/" + companyId, data)
      .then(({ data }) => {
        setError([]);      
        return data;
      })
      .catch(({ response }) => {
        setError(response.data.errors);
      });
  }

  function deleteCompany(companyId) {
    return ApiService.delete("v1/admin/companies/" + companyId)
      .then(({ data }) => {
        setError([]);     
        return data;
      })
      .catch(({ response }) => {
        return response.data;
      });
  }

  function getCompanyById(companyId) {
    return ApiService.get("v1/admin/companies/" + companyId)
    .then(({ data }) => {        
      return data;
    }).catch(({ response }) => {
        throw {status: response.data.status};
      });
  }

  function removeImageCompany(companyId) {
    return ApiService.delete("v1/admin/companies/photo/" + companyId)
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
    getAllCompanies,
    createCompany,
    updateCompany,
    getCompanyById,
    removeImageCompany,
    deleteCompany,
  };
});
