<template>
    <div class="card bg-transparent">
      <div class="card-body p-0 ">
        <Datatable
          @on-sort="sort"
          @on-items-select="onItemSelect"
          :data="tableData"
          :header="tableHeader"
          :enable-items-per-page-dropdown="true"
          :checkbox-enabled="false"
          checkbox-label="id"
        >
          <template v-slot:partnerCreatedAt="{ row: partner }">
            {{ partner.partnerCreatedAt }}
          </template>
          <template v-slot:partnerName="{ row: partner }">
            <a href="#" class="text-gray-600 text-hover-primary mb-1">
              {{ partner.partnerName }}
            </a>
          </template>
          <template v-slot:partnerEmail="{ row: partner }">
            {{ partner.partnerEmail }}
          </template>
          <template v-slot:countPartnerGuide="{ row: partner }">
            {{ partner.countPartnerGuide }}
          </template>
          <template v-slot:actions="{ row: partner }">
            <a href="#"  title="View" class="btn btn-icon btn-sm btn-primary me-2"><i class="bi bi-eye fw-bold fs-3"></i></a>
            <a href="#"  title="Edit" class="btn btn-icon btn-sm btn-primary me-2"><i class="bi bi-pencil fw-bold fs-3"></i></a>
            <a href="#"  title="Delete" class="btn btn-icon btn-sm btn-primary"><i class="bi bi-trash fw-bold fs-3"></i></a>
          </template>
        </Datatable>
      </div>
    </div>
  </template>
  
  <script lang="ts">
  import { computed, defineComponent, onMounted, ref } from "vue";
  import Datatable from "@/components/kt-datatable/KTDataTable.vue";
  import type { Sort } from "@/components/kt-datatable//table-partials/models";
  import arraySort from "array-sort";
  import { useI18n } from "vue-i18n";
  
  export default defineComponent({
    name: "partners-listing",
    components: {
      Datatable,
    },
    setup() {
      const { t } = useI18n();
      const tableHeader = computed(() => [
        {
          columnName: t("date"),
          columnLabel: "partnerCreatedAt",
          sortEnabled: true,
          columnWidth: 175,
        },
        {
          columnName: t("name"),
          columnLabel: "partnerName",
          sortEnabled: true,
          columnWidth: 175,
        },
        {
          columnName: t("email"),
          columnLabel: "partnerEmail",
          sortEnabled: true,
          columnWidth: 230,
        },
        {
          columnName: t("guide", 2),
          columnLabel: "countPartnerGuide",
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

      const selectedIds = ref<Array<number>>([]);
  
      const tableData = ref();
      const initpartners = ref();
  
      onMounted(() => {
        initpartners.value.splice(0, tableData.value.length, ...tableData.value);
      });
  
      const search = ref<string>("");
      const searchItems = () => {
        tableData.value.splice(0, tableData.value.length, ...initpartners.value);
        if (search.value !== "") {
          let results = [];
          for (let j = 0; j < tableData.value.length; j++) {
            if (searchingFunc(tableData.value[j], search.value)) {
              //results.push(tableData.value[j]);
            }
          }
          tableData.value.splice(0, tableData.value.length, ...results);
        }
      };
  
      const searchingFunc = (obj: any, value: string): boolean => {
        for (let key in obj) {
          if (!Number.isInteger(obj[key]) && !(typeof obj[key] === "object")) {
            if (obj[key].indexOf(value) != -1) {
              return true;
            }
          }
        }
        return false;
      };
  
      const sort = (sort: Sort) => {
        const reverse: boolean = sort.order === "asc";
        if (sort.label) {
          arraySort(tableData.value, sort.label, { reverse });
        }
      };
      const onItemSelect = (selectedItems: Array<number>) => {
        selectedIds.value = selectedItems;
      };
  
      return {
        tableData,
        tableHeader,
        search,
        searchItems,
        selectedIds,
        sort,
        onItemSelect,
      };
    },
  });
  </script>
  