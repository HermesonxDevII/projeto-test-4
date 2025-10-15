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
  User: 
    {
      id:string;
      image:string;
    }  
}

export const useCustomerStore = defineStore("customer", () => {
  const errors = ref({});

  function setError(error: any) {
    errors.value = { ...error };
  }

  function getAllCustomers() {
    return ApiService.get("v1/partner/customers/")
      .then(({ data }) => {        
        return data;
      }).catch(({ response }) => {
        setError(response.data.errors);        
      });
  }

  return {
    errors,
    getAllCustomers
  };
});
