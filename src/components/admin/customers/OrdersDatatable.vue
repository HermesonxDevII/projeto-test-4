<template>  
    <Skeleton class="mt-10" :loading="skeletonLoading" :count="1"></Skeleton> 
        <ToolbarDatatable 
        v-show="!skeletonLoading"
          aditionaClass="mt-10 mb-9"
          :toolbarTitleDatatable="t('customerGuides')"
          :showSearchInputText="false"
        />    
        <div class="card bg-transparent"  v-if="!skeletonLoading">
          <div class="card-body p-0 ">                 
            <Datatable             
              :data="tableData"
              :header="tableHeader"
              :enable-items-per-page-dropdown="false"
              :checkbox-enabled="false"
              checkbox-label="id"
            >
              <template v-slot:createdAt="{ row: order }" >
                {{ order.createdAt }}
              </template>
              <template v-slot:guideTitle="{ row: order }">
                  {{ order.guideTitle }}
              </template>
              <template v-slot:guideExpires="{ row: order }">
                {{ order.guideExpires }}
              </template>     
              <template v-slot:status="{ row: order }">
                <span class="badge badge-success" v-if="order._status == 1">{{ t(order.status) }}</span>
                <span class="badge badge-warning" v-else>{{ t(order.status) }}</span>
              </template>   
              <template v-slot:_usedVsTotalVouchers="{ row: order }">
                {{ order._usedVsTotalVouchers }}
              </template>  
              <template v-slot:actions="{ row: order }">
                <a :href="`${actionShow}/${order.orderId}`"  title="View" class="btn btn-primary float-end me-3" v-if="order._status == 1">
                  {{ t('open') }}
                </a>      
                <a :href="order.paymentLink" target="_blank"  title="View" class="btn btn-primary float-end  me-3" v-else>Payment link</a>             
              </template>
            </Datatable>
          </div>
        </div>

      </template>
      
      <script lang="ts">
      import { defineComponent, ref, onBeforeMount, computed } from "vue";
      import ToolbarDatatable from "@/components/kt-datatable/ToolbarDatatable.vue";
      import Datatable from "@/components/kt-datatable/KTDataTable.vue";
      import Skeleton from "@/components/skeleton/SkeletonForm.vue";
      import { useRoute } from "vue-router";
      import { useI18n } from "vue-i18n";

      export default defineComponent({
        name: "vouchers-datatable",
        props:{
          actionNew:String,
          orders:{
            type:Array,
            required:false,
            default:[]
          }
        },
        emits:['selected-vouchers', 'on-page-change'],
        components: {
          Datatable,
          ToolbarDatatable,
          Skeleton
        },
        setup(props) {
          const { t } = useI18n();
          const skeletonLoading = ref(true);
          const route = useRoute(); 
          const tableData = ref<Array<any>>([]);
          const initorders = ref<Array<any>>([]);     
            
          const actionShow = ref(route.meta.actionShow);

            onBeforeMount(async () => {        
            try {
              /* Begin Load Customer byId */
              tableData.value = props.orders;
              initorders.value.splice(0, tableData.value.length, ...tableData.value);
              /* End Load Customer byId */        
              skeletonLoading.value=false;
            }finally{}
          });  
    
          const tableHeader = computed(() => [
            {
              columnName: t("purchase"),
              columnLabel: "createdAt",
              sortEnabled: true,
              columnWidth: 175,
            },
            {
              columnName: t("guide"),
              columnLabel: "guideTitle",
              sortEnabled: true,
              columnWidth: 280,
            },
            {
              columnName: t("expiresAt"),
              columnLabel: "guideExpires",
              sortEnabled: true,
              columnWidth: 120,
            },            
            {
              columnName: t("used"),
              columnLabel: "_usedVsTotalVouchers",
              sortEnabled: true,
              columnWidth: 120,
            },
            {
              columnName: "Status",
              columnLabel: "status",
              sortEnabled: true,
              columnWidth: 120,
            },
            {
              columnName: "",
              columnLabel: "actions",
              sortEnabled: false,
              columnWidth: 200,
            },
          ]);   

       
            return {
              actionShow,
              tableData,
              tableHeader,
              skeletonLoading,
              t
            }    
          }
      });
      </script>
      