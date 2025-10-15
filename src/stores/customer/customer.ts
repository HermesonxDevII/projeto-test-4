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

  function createCustomer(data) {
    return ApiService.post("v1/register/customers", data)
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
    createCustomer
  };
});
