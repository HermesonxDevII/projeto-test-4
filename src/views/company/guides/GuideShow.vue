<template>
  <Skeleton :loading="skeletonLoading" :count="12"></Skeleton>  
      <OrderVouchersDatatable
        :guideOrder="customerInfo"
      />
  </template>  
  <script lang="ts">
    import { defineComponent, ref, onBeforeMount} from "vue";
    import { useGuideStore , type Guide} from "@/stores/company/guide";
    import { useRoute } from "vue-router";
    import Skeleton from "@/components/skeleton/SkeletonForm.vue";
    import OrderVouchersDatatable from "@/components/company/OrderVouchersDatatable.vue";
  
    export default defineComponent({
      name: "guide-order-show",
      props:{
        voucherCompany:Object,
        actionEdit:String,
        customerId:String
      },
      components:{
        Skeleton,
        OrderVouchersDatatable,
      },
      setup() {
        const skeletonLoading = ref(true);
        const route = useRoute();  
        const guideStore = useGuideStore();
        const guideId = ref(route.params.guideId);
        const customerInfo = ref();
        const voucherInfo = ref();

        /* Begin Actions Buttons */
        const actionEdit = ref(route.meta.actionEditRegister);
        const actionVoucherEdit = ref(route.meta.actionVoucherEditRegister);
        /* End Actions Buttons */
  
        const tableData = ref<Array<Guide>>([]);
        const initorders = ref<Array<Guide>>([]);  
  
        onBeforeMount(async () => {        
          try {
            /* Begin Load Customer byId */
            const {data} = await guideStore.getOrderVouchersByGuideId(guideId.value);
            customerInfo.value = data;
            tableData.value = customerInfo.value;
            initorders.value.splice(0, tableData.value.length, ...tableData.value);
            /* End Load Customer byId */     

            skeletonLoading.value=false;
          }finally{}
        });   

        return{
          skeletonLoading,
          guideId,
          actionEdit,
          actionVoucherEdit,
          tableData,
          customerInfo,
          voucherInfo,
        }    
      }    
  });
  
  </script>