<template>
  <Skeleton :loading="skeletonLoading" :count="2"></Skeleton>   
  <ToolbarDatatable 
    v-if="!skeletonLoading"
    :actionNew="`${actionNew}`"
    @search-datatable="searchItems"
    :placeHolder="t('searchSegments')"  
    :buttonTitle="t('addNew')"  
    />  
    <div class="card bg-transparent" v-if="!skeletonLoading">
      <div class="card-body p-0 ">
        <Datatable
          @on-sort="sort"
          :data="tableData"
          :header="tableHeader"
          :enable-items-per-page-dropdown="true"
          :checkbox-enabled="false"
          checkbox-label="id"          
        >
          <template v-slot:segmentName="{ row: segment }">
            <a href="#" class="text-gray-600 text-hover-primary mb-1">
              {{ segment.segmentName }}
            </a>
          </template>          
          <template v-slot:actions="{ row: segment }">
            <div class="text-end me-3">
              <a :href="`${actionEdit}/${segment.segmentId}`" title="Edit" class="btn btn-icon btn-sm btn-primary me-2"><i class="bi bi-pencil fw-bold fs-3"></i></a>
              <button @click="confirmDelete(segment.segmentId)" title="Delete" class="btn btn-icon btn-sm btn-primary "><i class="bi bi-trash fw-bold fs-3"></i></button>
            </div>
          </template>
        </Datatable>
      </div>
    </div>
  </template>
  
  <script lang="ts">
  import { computed, defineComponent, onMounted, ref } from "vue";
  import Datatable from "@/components/kt-datatable/KTDataTable.vue";
  import type { Sort } from "@/components/kt-datatable//table-partials/models";
  import { useSegmentStore, type Segment } from "@/stores/admin/segment";
  import { useSearchItems, useSort } from "@/composables/Datatable";
  import { useRoute } from "vue-router";
  import Swal from "sweetalert2/dist/sweetalert2.js";
  import Skeleton from "@/components/skeleton/SkeletonForm.vue";
  import ToolbarDatatable from "@/components/kt-datatable/ToolbarDatatable.vue";
  import { useI18n } from "vue-i18n";

  
  export default defineComponent({
    name: "segment-listing",
    props:{
      actionNew:String
    },
    components: {
      Datatable,
      Skeleton,
      ToolbarDatatable,
    },
    setup() {
      const { t } = useI18n();
      const skeletonLoading = ref(true);
      const route = useRoute(); 

      const tableHeader = computed(() => [
        {
          columnName: t("name"),
          columnLabel: "segmentName",
          sortEnabled: true,
          columnWidth: 175,
        },        
        {
          columnName: "",
          columnLabel: "actions",
          sortEnabled: false,
          columnWidth: 135,
        },
      ]);    

      const segmentStore = useSegmentStore();      
      const actionEdit = ref(route.meta.actionEditRegister);

      const actionNew = ref(route.meta.actionNewRegister);
      const actionShow = ref(route.meta.actionShowRegister);
  
      const tableData = ref<Array<Segment>>([]);
      const initisegments = ref<Array<Segment>>([]);
  
      onMounted(async () => {        
        try {
          const segment = await segmentStore.segments();
          tableData.value = segment.data;
          initisegments.value.splice(0, tableData.value.length, ...tableData.value);
          skeletonLoading.value=false;
        }finally{}        
      });
  
      const searchItems = (search) => {
        let results: Array<Segment> = []
        let searchableKeys = ["segmentName"];
        useSearchItems(search, results, tableData, initisegments, searchableKeys);
      };  
 
      const sort = (sort: Sort) => {
        useSort(sort, tableData)
      };

      const confirmDelete = (segmentId) => {
        Swal.fire({
          title: t('areYouSure'),
          text: t('deleteRegisterText'),
          icon: 'warning',
          showCancelButton: true,
          confirmButtonColor: '#7059d9',
          cancelButtonColor: '#f1416c',
          confirmButtonText: t('deleteRegisterConfirmText'),
          cancelButtonText: t('cancel')
        }).then((result) => {

          if (result.isConfirmed) {
              //Delete Segment
              segmentStore.deleteSegment(segmentId);

              //Update Datatable data
              for (let i = 0; i < tableData.value.length; i++) {
                if (tableData.value[i].segmentId === segmentId) {
                  tableData.value.splice(i, 1);
                }
              }
              //Success
              Swal.fire(
                t("deletedMsgTitle"),
                t("deletedMsgText"),
                'success'
                )
          }
        })
      }
  
      return {
        actionEdit,
        actionNew,
        actionShow,
        skeletonLoading,
        tableData,
        tableHeader,
        searchItems,
        sort,
        confirmDelete,
        t
      };
    },
  });
  </script>
  