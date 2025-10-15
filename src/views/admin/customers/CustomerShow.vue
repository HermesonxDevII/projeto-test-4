<template>
    <Skeleton :loading="skeletonLoading" :count="12"></Skeleton>   
      <CustomerInfoShow
        v-if="!skeletonLoading"
        :customerInfo="customerInfo"
        :customerAvatar="customerAvatar"
        :actionEdit="`${actionEdit}`"
        :customerId="`${customerId}`"
      />
        <div class="card bg-transparent"  v-if="!skeletonLoading">
          <div class="card-body p-0 ">                 
            <ShowOrdersDatatable :orders="tableData"/>            
          </div>
        </div>
    </template>
    
    <script lang="ts">
      import { defineComponent, ref, onBeforeMount} from "vue";
      import { useCustomerStore , type Customer} from "@/stores/admin/customer";
      import { useRoute } from "vue-router";
      import Skeleton from "@/components/skeleton/SkeletonForm.vue";
      import ShowOrdersDatatable from "@/components/admin/customers/OrdersDatatable.vue";
      import CustomerInfoShow from "@/components/admin/customers/CustomerInfoShow.vue";
    
      export default defineComponent({
        name: "show-order-datatable",
        components:{
          Skeleton,
          ShowOrdersDatatable,
          CustomerInfoShow
        },
        props:{
          actionEdit:String,
          customerId:String
        },
        setup() {
          const skeletonLoading = ref(true);
          const route = useRoute();
          const customerStore = useCustomerStore();
          const customerId = ref(route.params.customerId);
          const prepareModal = ref();
          const customerInfo = ref();
          const customerAvatar = ref();          
    
          /* Begin Actions Buttons */
          const actionEdit = ref(route.meta.actionEditRegister);
          /* End Actions Buttons */
    
          const tableData = ref<Array<Customer>>([]);
          const initorders = ref<Array<Customer>>([]);  
    
          onBeforeMount(async () => {        
            try {
              /* Begin Load Customer byId */
              const {customer} = await customerStore.getCustomerById(customerId.value);
              customerInfo.value = customer;

              if(customerInfo.value.customerAvatar)
                customerAvatar.value = import.meta.env.VITE_APP_API_URL+customerInfo.value.customerAvatar;

              tableData.value = customerInfo.value.Orders;
              initorders.value.splice(0, tableData.value.length, ...tableData.value);
              /* End Load Customer byId */        
              skeletonLoading.value=false;
            }finally{}
          });   
    
          return{
            skeletonLoading,
            customerId,
            actionEdit,
            tableData,
            customerInfo,
            prepareModal,
            customerAvatar,
            CustomerInfoShow
          }    
        }    
    });
    
    </script>