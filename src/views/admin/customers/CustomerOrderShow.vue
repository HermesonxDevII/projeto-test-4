<template>
    <Skeleton :loading="skeletonLoading" :count="12"></Skeleton>  
    <CustomerInfoShow
        v-if="!skeletonLoading"
        :customerInfo="customerInfo"
        :customerAvatar="customerAvatar"
        :actionEdit="`${actionEdit}`"
        :customerId="customerInfo.customerId"
      /> 
        <OrderVouchersDatatable
          :guideOrder="customerInfo"
        />
    </template>
    
    <script lang="ts">
      import { defineComponent, ref, onBeforeMount} from "vue";
      import { useCustomerStore , type Customer} from "@/stores/admin/customer";
      import { useRoute } from "vue-router";
      import Skeleton from "@/components/skeleton/SkeletonForm.vue";
      import OrderVouchersDatatable from "@/components/admin/customers/OrderVouchersDatatable.vue";
      import CustomerInfoShow from "@/components/admin/customers/CustomerInfoShow.vue";
    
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
          const customerStore = useCustomerStore();
          const orderId = ref(route.params.orderId);
          const customerInfo = ref();
          const voucherInfo = ref();
          const customerAvatar = ref();   
    
          /* Begin Actions Buttons */
          const actionEdit = ref(route.meta.actionEditRegister);
          const actionVoucherEdit = ref(route.meta.actionVoucherEditRegister);
          /* End Actions Buttons */
    
          const tableData = ref<Array<Customer>>([]);
          const initorders = ref<Array<Customer>>([]);  
    
          onBeforeMount(async () => {        
            try {
              /* Begin Load Customer byId */
              const {guideOrder} = await customerStore.getCustomerGuideByOrderId(orderId.value);
              customerInfo.value = guideOrder;

              if(customerInfo.value.customerAvatar)
                customerAvatar.value = import.meta.env.VITE_APP_API_URL+customerInfo.value.customerAvatar;

              tableData.value = customerInfo.value.vouchers;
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
            customerInfo,
            voucherInfo,
            customerAvatar
          }    
        }    
    });
    
    </script>