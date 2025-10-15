<template>
    <Skeleton :loading="skeletonLoading" :count="1"></Skeleton>  
    <CustomerInfoShow
        v-if="!skeletonLoading"
        :customerInfo="orderInfo"
        :customerAvatar="customerAvatar"
        :actionEdit="`${actionEdit}`"
        :customerId="orderInfo.customerId"
      /> 
        <OrderVouchersDatatable
          :guideOrder="orderInfo"
        />
    </template>
    
    <script lang="ts">
      import { defineComponent, ref, onBeforeMount} from "vue";
      import { useOrderStore , type Order} from "@/stores/customer/order";
      import { useRoute } from "vue-router";
      import Skeleton from "@/components/skeleton/SkeletonForm.vue";
      import OrderVouchersDatatable from "@/components/customer/OrderVouchersDatatable.vue";
      import CustomerInfoShow from "@/components/customer/CustomerInfoShow.vue";
    
      export default defineComponent({
        name: "customer-show",
        props:{
          voucherCompany:Object,
          actionEdit:String,
          customerId:String
        },
        components:{
          Skeleton,
          OrderVouchersDatatable,
          CustomerInfoShow
        },
        setup() {
          const skeletonLoading = ref(true);
          const route = useRoute();  
          const orderStore = useOrderStore();
          const orderId = ref(route.params.orderId);
          const orderInfo = ref();
          const voucherInfo = ref();
          const customerAvatar = ref();   
    
          /* Begin Actions Buttons */
          const actionEdit = ref(ref(route.meta.actionEditMyProfile));
          const actionVoucherEdit = ref(route.meta.actionVoucherEditRegister);
          /* End Actions Buttons */
    
          const tableData = ref<Array<Order>>([]);
          const initorders = ref<Array<Order>>([]);  
    
          onBeforeMount(async () => {        
            try {
              /* Begin Load Customer byId */
              const {guideOrder} = await orderStore.getCustomerGuideByOrderId(orderId.value);
              orderInfo.value = guideOrder;

              if(orderInfo.value.customerAvatar)
                customerAvatar.value = import.meta.env.VITE_APP_API_URL+orderInfo.value.customerAvatar;

              tableData.value = orderInfo.value.vouchers;

              initorders.value.splice(0, tableData.value.length, ...tableData.value);
              /* End Load Customer byId */     

              skeletonLoading.value=false;
            }finally{}
          });   

          return{
            skeletonLoading,
            orderId,
            actionEdit,
            actionVoucherEdit,
            tableData,
            orderInfo,
            voucherInfo,
            customerAvatar
          }    
        }    
    });
    
    </script>