import { ref } from "vue";
import { defineStore } from "pinia";
import ApiService from "@/core/services/ApiService";

export interface Order {
    orderId:String;
    orderCreatedAt: string;
    orderExpiresAt: string;
    orderGuideTitle: string;
    orderStatus:string;
    orderPrice?: string;
    _orderStatus:string;
    OrderPaymentLink:string;
    OrderPaymentDetails: string;
    OrderValidateCode?: string;    
    customer: {
      customerId:string;
      customerName:string;
      customerEmail:string;
      customerAvatar:string;
    };
    currency: {
      currencyId: String;
      currencyName: String;
      currencyCode: String;
    }
  }

export const useOrderStore = defineStore("order", () => {
  const errors = ref({});
  function setError(error: any) {
    errors.value = { ...error };
  }

function getAllOrders(id="") {
    return ApiService.get("v1/admin/orders/"+id)
    .then(({ data }) => {        
      return data;
    }).catch(({ response }) => {
        setError(response.data.errors);        
      });
}

  return {
    errors,
    getAllOrders,
  }
});
