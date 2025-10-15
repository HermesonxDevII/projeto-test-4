<template>  
    <Skeleton class="mt-10" :loading="skeletonLoading" :count="1"></Skeleton> 
    <ToolbarDatatable 
    v-if="!skeletonLoading"
    :toolbarTitleDatatable="customerInfo.guideTitle"
    @search-datatable="searchItems"
    :actionModal="(guideOrder._OrderPaymentStatus == 1 && !customerInfo.OrderIsExpired) ? modalContent : ''"
    :modalTitle="t('guideCode')"
    :modalDescription="t('copyCode')"
    :placeHolder="t('searchVouchers')"  
    :buttonModalTitle="t('viewCode')"
    aditionaClass="mt-4 mb-9"
    /> 
    <div class="card bg-"  v-if="!skeletonLoading">
          <div class="card-body p-0 ">
             <!--begin::Option-->
             <div class="d-flex justify-content-end mt-8" v-if="guideOrder._OrderPaymentStatus == 1">
                  <!--begin::Check-->
                  <div
                    class="form-check form-check-custom form-check-solid form-check-light-info form-switch me-10"
                  >
                    <input
                      @change="showAvailable"
                      class="form-check-input w-45px h-30px"
                      type="checkbox"
                      value="true"
                      id="kt_builder_header_fixed_desktop"
                      v-model="checkVoucherAvailable"
                    />
                    <!--begin::Label-->
                    <label
                      class="form-check-label text-gray-800 fw-bold ms-5"
                      for="kt_builder_header_fixed_desktop"
                      >{{ t('viewOnlyAvailable') }}</label
                    >
                    <!--end::Label-->
                  </div>
                  <!--end::Check-->
                </div>

                <div class="d-flex justify-content-end mt-8" v-else>
                  <div
                    class="form-check form-check-custom form-check-solid form-check-light-info form-switch me-10"
                  >
                  <a
                     :href="guideOrder.OrderPaymentLink"
                     target="_blank"
                    class="btn btn-sm fw-bold btn-success p-3 ps-5 pe-5 ms-4"
                    >{{ t('pay') }}</a
                  >
                </div>
                </div>
            <Datatable             
              :data="tableData"
              :header="tableHeader"
              :enable-items-per-page-dropdown="false"
              :checkbox-enabled="false"
              checkbox-label="id"
            >
              <template v-slot:business_name="{ row: order }" >
                {{ order.voucherCompany.business_name }}
              </template>
              <template v-slot:id="{ row: order }">
                <span v-if="guideOrder._OrderPaymentStatus == 1">
                    <span v-if="customerInfo.vouchersPurchasedByCustomer.includes(order.voucherId)" class="badge badge-light-primary">{{ t('usedSingular') }}</span>    
                    <span v-else-if="customerInfo.OrderIsExpired" class="badge badge-secondary">{{ t('overdue') }}</span>
                    <span v-else class="badge badge-success">{{ t('available') }}</span>  
                </span>   
                <span v-else class="badge badge-warning">{{ t(guideOrder.OrderPaymentStatus) }}</span>          
              </template>
              <template v-slot:voucherPeriods="{ row: order }">
                <div class="d-flex align-items-center">
                    <p v-for="period in order.voucherPeriods" class="fs-6 text-gray-400 mb-0 me-8">
                        <span class="fs-6 text-gray-600 fw-bold me-3">
                            {{  (period.label == null)? `${period.start_time} - ${period.final_time}`: period.label }}</span> 
                            {{ period.days_week.map(element=>t(element)).join("-") }}
                    </p>
                </div>
              </template>     
              <template v-slot:actions="{ row: order }">               
                <button @click="openModal(order.voucherId, customerInfo.vouchersPurchasedByCustomer.includes(order.voucherId))"  title="Ver" class="btn btn-icon btn-sm btn-primary float-end me-3" data-bs-toggle="modal" data-bs-target="#voucherPeriods" ><i class="bi bi-eye fw-bold fs-3"></i></button>
              </template>
            </Datatable>
          </div>
        </div>

        <ModalVoucherPeriods
            :prepareModal="prepareModal"
            :voucherCompany="voucherInfo"
            :statusVoucher="statusVoucher"
        />

      </template>
      
      <script lang="ts">
      import { defineComponent, ref, onBeforeUpdate, watch, computed } from "vue";
      import ToolbarDatatable from "@/components/kt-datatable/ToolbarDatatable.vue";
      import Datatable from "@/components/kt-datatable/KTDataTable.vue";
      import Skeleton from "@/components/skeleton/SkeletonForm.vue";
      import { useRoute } from "vue-router";
      import { useVoucherStore } from "@/stores/customer/voucher";
      import ModalVoucherPeriods from "@/components/modals/admin/VoucherPeriods.vue";
      import {useToast} from 'vue-toast-notification';
      import type { Sort } from "@/components/kt-datatable//table-partials/models";
      import { useSearchItems, useSort } from "@/composables/Datatable";
      import { useI18n } from "vue-i18n";

      export default defineComponent({
        name: "order-vouchers-datatable",
        props:{
          guideOrder:{
            type:Object,
            required:false,
            default:{}
          }
        },
        emits:['selected-vouchers', 'on-page-change'],
        components: {
          Datatable,
          ToolbarDatatable,
          Skeleton,
          ModalVoucherPeriods
        },
        setup(props) {
          const { t } = useI18n();
          const skeletonLoading = ref(true);
          const route = useRoute(); 
          const tableData = ref([]);
          const initivouchers = ref([]); 
          const voucherInfo = ref();
          const voucherStore = useVoucherStore();            
          const actionShow = ref(route.meta.actionShow);
          const prepareModal = ref();
          const customerInfo = ref();
          const modalContent = ref();
          const checkVoucherAvailable = ref(false);

          onBeforeUpdate(async () => {        
            try {
              /* Begin Load Customer byId */
              const guideOrder = props.guideOrder;
              customerInfo.value = guideOrder;

              if(!checkVoucherAvailable.value)
              tableData.value = customerInfo.value.vouchers;
              
              initivouchers.value.splice(0, tableData.value.length, ...tableData.value);
              modalContent.value = customerInfo.value.OrderValidationCode;
              /* End Load Customer byId */     

              skeletonLoading.value=false;
            }finally{}
          });  

            const openModal = (voucherId, usable) => {
              prepareModal.value = true;
              if(!usable)
                showVoucherPeriods(voucherId);
              else
                showVoucherUsableInfo(voucherId);
            } 

            const showVoucherPeriods = async (voucherId)  => {
              const voucher = await voucherStore.getVoucherById(voucherId);
              voucherInfo.value = voucher;
              statusVoucher.value = true;
              prepareModal.value = false;
            }

            const showAvailable = (e) => {
              const target = e.target as HTMLInputElement;
              const originalTable = tableData.value;
              if(target.checked)
                tableData.value = tableData.value.filter(item => !customerInfo.value.vouchersPurchasedByCustomer.includes(item['voucherId']));
              else
                tableData.value = originalTable;                 
            } 

            const toast = useToast();
            const statusVoucher = ref(true);

            const showVoucherUsableInfo = async (voucherId)  => {
            const voucher = await voucherStore.getVoucherUsableInfo(voucherId, customerInfo.value.customerId, customerInfo.value.guideId);
            voucherInfo.value = voucher;
            if(voucher.voucher.length == 0) {
              toast.error(          
                  'Ocorreu um erro inesperado, entre em contato com a nossa equipe.',
                  {
                      duration:5000,
                      position:"top-right",
                      pauseOnHover:true
                  }
                ); 
            }
            statusVoucher.value = false;
            prepareModal.value = false;
            }

            const searchItems = (search) => {
              let results = []
              let searchableKeys = ["voucherCompany.business_name"];
              useSearchItems(search, results, tableData, initivouchers, searchableKeys);
              checkVoucherAvailable.value = false;
            };  
      
            const sort = (sort: Sort) => {
              useSort(sort, tableData)
            };
    
            const tableHeader = computed(() => [
            {
              columnName: t('company'),
              columnLabel: "business_name",
              sortEnabled: true,
              columnWidth: 175,
            },
            {
              columnName: "Status",
              columnLabel: "id",
              sortEnabled: true,
              columnWidth: 80,
            },
            {
              columnName: t('whenToUse'),
              columnLabel: "voucherPeriods",
              sortEnabled: true,
              columnWidth: 120,
            },           
            {
              columnName: "",
              columnLabel: "actions",
              sortEnabled: false,
              columnWidth: 50,
            },
          ]);       
            return {
              actionShow,
              tableData,
              tableHeader,
              skeletonLoading,
              voucherInfo,
              openModal,
              prepareModal,
              statusVoucher,
              customerInfo,
              searchItems,
              sort,
              modalContent,
              showAvailable,
              checkVoucherAvailable,
              t
            }
    
          }
      });
      </script>
      