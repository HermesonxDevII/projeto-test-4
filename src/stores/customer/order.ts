import { ref } from "vue";
import { defineStore } from "pinia";
import ApiService from "@/core/services/ApiService";

export interface Order {
    orderId:String;
    orderCreatedAt: string;
    orderExpiresAt: string;
    orderGuideTitle: string;
    orderGuideThumb?: string;
    orderStatus:string;
    _orderStatus:string;
    _usedVouchersThisGuide: String;
    _guideTotalVouchers: String;
    OrderPaymentLink:string;
    OrderPaymentDetails: string;
    OrderValidateCode?: string; 
    OrderIsExpired: boolean;  
    customer: 
      {
        customerId:string;
        customerName:string;
        customerEmail:string;
        customerAvatar:string;
      },
    isGiftCard: boolean;
    giftCardRedeemed?: boolean;
    giftCard: {
      order_id: string;
      customer_id: string;
      validation_code: string;
      redeemed_at: string
    }
  }

export const useOrderStore = defineStore("order", () => {
  const errors = ref({});
  function setError(error: any) {
    errors.value = { ...error };
  }

function getAllOrders() {
    return ApiService.get("v1/customer/orders/")
    .then(({ data }) => {        
      return data;
    }).catch(({ response }) => {
        setError(response.data.errors);        
      });
}

function getMyOrderGuides(data = {}) {
  return ApiService.query("v1/customer/order/my_guides", { params: data })
    .then(({ data }) => {        
      return data;
    }).catch(({ response }) => {
      setError(response.data.errors);        
    });
}

function getCustomerGuideByOrderId(orderId) {
  return ApiService.get("v1/customer/customers/order/" + orderId)
  .then(({ data }) => {        
    return data;
  }).catch(({ response }) => {
      if (response.data.status == 403) {
        document.location = '/403';
      }

      setError(response.data.errors);        
    });
}

  return {
    errors,
    getAllOrders,
    getMyOrderGuides,
    getCustomerGuideByOrderId,
  }
});
