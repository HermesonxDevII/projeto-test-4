import { ref } from "vue";
import { defineStore } from "pinia";
import ApiService from "@/core/services/ApiService";

export interface Customer {
  customerId:String;
  customerName: string;
  customerEmail:string;
  customerAvatar:string;
  customerCpf:string;
  customerPhone:string;
  customerAddress?: string,
  customerNeighborhood?: string,
  customerNumber?: string,
  customerComplement?: string,
  customerState?: string,
  customerCity?: string,
  customerZipcode?: string,
  User: {
    id:string;
    image:string;
  },
  customerCountry: {
    countryId: string;
    countryName: string;
    countryCode: string;
    countryFlag: string;
  }
}

export const useCustomerStore = defineStore("customer", () => {
  const errors = ref({});
  function setError(error: any) {
    errors.value = { ...error };
  }

function getAllCustomers(id="") {
    return ApiService.get("v1/admin/customers/"+id)
    .then(({ data }) => {        
      return data;
    }).catch(({ response }) => {
        setError(response.data.errors);        
      });
}

  function updateCustomer(customerId, data) {
    return ApiService.put("v1/admin/customers/" + customerId, data)
      .then(({ data }) => {
        setError([]);      
        return data;
      })
      .catch(({ response }) => {
        setError(response.data.errors);
      });
  }

  function deleteCustomer(customerId) {
    return ApiService.delete("v1/admin/customers/" + customerId)
      .then(({ data }) => {
        setError([]);     
        return data;
      })
      .catch(({ response }) => {
        return response.data;
      });
  }

  function getCustomerById(customerId) {
    return ApiService.get("v1/admin/customers/" + customerId)
    .then(({ data }) => {        
      return data;
    }).catch(({ response }) => {
        setError(response.data.errors);        
      });
  }

  function getCustomerGuideByOrderId(orderId) {
    return ApiService.get("v1/admin/customers/order/" + orderId)
    .then(({ data }) => {        
      return data;
    }).catch(({ response }) => {
        setError(response.data.errors);        
      });
  }

  function removeImageCustomer(customerId) {
    return ApiService.delete("v1/admin/customers/photo/" + customerId)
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
    getAllCustomers,
    updateCustomer,
    deleteCustomer,
    getCustomerById,
    removeImageCustomer,
    getCustomerGuideByOrderId,
  };
});
