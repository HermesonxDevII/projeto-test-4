<template>  
<Skeleton class="mt-10" :loading="skeletonLoading" :count="1"></Skeleton> 
    <ToolbarDatatable 
    v-show="!skeletonLoading"
      @search-datatable="searchItems"
      :placeHolder="t('searchVouchers')"
      aditionaClass="mt-10 mb-9"
      :toolbarTitleDatatable="(selectedIds.length > 0)? `${t('includeVouchersInTheGuide')} (${selectedIds.length})`:`${t('includeVouchersInTheGuide')}`"
      :dropDownPlaceHolder="t('selectOneOrMoreSegments')"
      :dropDownToolData="categories"
      @dropdown-search="dropDownSearchItems"
    />     
       
    <div class="card bg-transparent" v-if="!skeletonLoading">
      <div class="card-body p-0 ">
        <Datatable
          v-show="!skeletonLoading"
          @on-sort="sort"
          @on-items-select="onItemSelect"
          :data="tableData"
          :header="tableHeader"
          checkbox-label="voucherId"
          :loading="loading"
          :itemsPerPage="10"
          :itemsPerPageDropdownEnabled="false"
          :checkbox-enabled="true"
          @page-change="pageChange"
          :selectedIdsCheckboxeDatatable="selectedIdsCheckboxeDatatable"
        >         
          <template v-slot:voucherTitle="{ row: voucher }">
            {{ voucher.voucherTitle }}
          </template>
          <template v-slot:_totalGuides="{ row: voucher }">
            {{ voucher._totalGuides }}
          </template>         
        </Datatable>
      </div>
    </div>
  </template>
  
  <script lang="ts">
  import { defineComponent, ref, onMounted, computed } from "vue";
  import type { Sort } from "@/components/kt-datatable//table-partials/models";
  import ToolbarDatatable from "@/components/kt-datatable/ToolbarDatatable.vue";
  import { useSearchItems, useSort } from "@/composables/Datatable"; 
  import { useSegmentStore } from "@/stores/partner/segment"; 
  import { useVoucherStore , type Voucher} from "@/stores/partner/voucher";
  import Datatable from "@/components/kt-datatable/KTDataTable.vue";
  import Skeleton from "@/components/skeleton/SkeletonForm.vue";
  import { useI18n } from "vue-i18n";

  export default defineComponent({
    name: "vouchers-datatable",
    props:{
      actionNew:String,
      selectedIdsCheckboxeDatatable:Array
    },
    emits:['selected-vouchers', 'on-page-change'],
    components: {
      Datatable,
      ToolbarDatatable,
      Skeleton
    },
    setup(props, {emit}) {
      const { t } = useI18n();
      const skeletonLoading = ref(true);
      const segmentStore = useSegmentStore();
      const tableData = ref([]);
      const categories = ref([{}]);
      const loading = ref(false);

      const tableHeader = computed(() => [
        {
          columnName: t('title'),
          columnLabel: "voucherTitle",
          sortEnabled: true,
          columnWidth: 230,
        },
        {
          columnName: t('linkedGuides'),
          columnLabel: "_totalGuides",
          sortEnabled: true,
          columnWidth: 175,
        },
      ]);

      const selectedIds = ref<Array<number>>([]);
      const vouchers = ref();
      const initvouchers = ref<Array<Voucher>>([]); 
      const voucherStore = useVoucherStore();
      const filteredVoucher = ref(); 

      const dropDownSearchItems = async (search) => {        
        loading.value=true;
        //Begin Load dropdown search
        if(search.length > 0) {
          filteredVoucher.value = await voucherStore.getVouchersByCompanySegmentId(search);
          tableData.value = filteredVoucher.value.data;
          initvouchers.value.splice(0, tableData.value.length, ...tableData.value);
        }else{
          tableData.value = vouchers.value;
        }
        loading.value=false;
        //End Load dropdown search
      }

      onMounted(async () => {        
        try {
            const voucher = await voucherStore.getAllVouchers();
            //Load vouchers datatable
            vouchers.value = voucher.data;
            tableData.value = voucher.data;
            initvouchers.value.splice(0, tableData.value.length, ...tableData.value);

            //Load Segments
            const segmentData = await segmentStore.segments();                    
            categories.value = segmentData.data.map(s=>({value:s.segmentId, label:s.segmentName}));

            skeletonLoading.value=false;
                }finally{}
        });

        const searchItems = (search) => {        
          let results = []
          let searchableKeys = ["voucherTitle"];
          useSearchItems(search, results, tableData, initvouchers, searchableKeys);
        };

        const sort = (sort: Sort) => {
            useSort(sort, tableData)
          };

        const onItemSelect = (selectedItems: Array<number>) => {
          if(!onPagChange.value) {
            selectedIds.value = selectedItems;
            emit('selected-vouchers', selectedIds.value );
          }
          onPagChange.value = false;
        };

        const onPagChange = ref(false);

        const pageChange = (p) => {
          onPagChange.value = true
          emit('on-page-change', p );
        }

        return {
          dropDownSearchItems,
          searchItems,
          sort,
          categories,
          tableData,
          tableHeader,
          loading,
          skeletonLoading,
          onItemSelect,
          pageChange,
          selectedIds,
          t
        }

      }
  });
  </script>
  