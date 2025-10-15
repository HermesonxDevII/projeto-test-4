<template>
    <Skeleton :loading="skeletonLoading" :count="2"></Skeleton>   
      <ToolbarDatatable 
      v-if="!skeletonLoading"
      @search-datatable="searchItems"
      :actionNew="`${actionNew}`"
      :placeHolder="t('searchUsers')"  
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
            <template v-slot:userName="{ row: user }">
              {{ user.userName }}
            </template>
            <template v-slot:userEmail="{ row: user }">
              <a href="#" class="text-gray-600 text-hover-primary mb-1">
                {{ user.userEmail }}
              </a>
            </template>
            <template v-slot:_userRole="{ row: user }">              
              <span 
              class="badge fw-bold fs-8 px-2 py-1 ms-2" 
              :class="(user.userRoleId == 1) ? 'badge-light-primary' : (user.userRoleId == 2) ? 'badge-warning' : 'badge-light-danger'"
              >{{ user._userRole }}</span>
            </template>
            <template v-slot:userCreated_at="{ row: user }">
              {{ user.userCreated_at }}
            </template>
            <template v-slot:actions="{ row: user }">
              <button @click="sendPassword(user.userId)" title="Send password" class="btn btn-icon btn-sm btn-primary me-2"><i class="bi bi-envelope fw-bold fs-3"></i></button>
              <a :href="`${actionEdit}/${user.userId}`" title="Edit" class="btn btn-icon btn-sm btn-primary me-2"><i class="bi bi-pencil fw-bold fs-3"></i></a>
              <button @click="confirmDelete(user.userId)" title="Delete" class="btn btn-icon btn-sm btn-primary"><i class="bi bi-trash fw-bold fs-3"></i></button>
            </template>
          </Datatable>
        </div>
      </div>
    </template>
    
    <script lang="ts">
    import { computed, defineComponent, onMounted, ref } from "vue";
    import Datatable from "@/components/kt-datatable/KTDataTable.vue";
    import type { Sort } from "@/components/kt-datatable//table-partials/models";
    import { useUserStore , type User} from "@/stores/admin/user";
    import Skeleton from "@/components/skeleton/SkeletonForm.vue";
    import ToolbarDatatable from "@/components/kt-datatable/ToolbarDatatable.vue"
    import { useRoute } from "vue-router";
    import Swal from "sweetalert2/dist/sweetalert2.js";
    import { useSearchItems, useSort } from "@/composables/Datatable";
    import { useI18n } from "vue-i18n";
    
    export default defineComponent({
      name: "users-listing",
      components: {
        Datatable,
        Skeleton,
        ToolbarDatatable,
      },
      props:{
        actionNew:String
      },
      setup() {  
        const { t } = useI18n();   
        const skeletonLoading = ref(true);
        const route = useRoute();  
        const tableHeader = computed(() => [
          {
            columnName: t("name"),
            columnLabel: "userName",
            sortEnabled: true,
            columnWidth: 100,
          },
          {
            columnName: t("email"),
            columnLabel: "userEmail",
            sortEnabled: true,
            columnWidth: 100,
          },     
          {
            columnName: t("profile"),
            columnLabel: "_userRole",
            sortEnabled: true,
            columnWidth: 100,
          },
          {
            columnName: t("createdAt"),
            columnLabel: "userCreated_at",
            sortEnabled: true,
            columnWidth: 100,
          },
          {
            columnName: "",
            columnLabel: "actions",
            sortEnabled: false,
            columnWidth: 100,
          },
        ]);
        
        const userStore = useUserStore();
  
        /* Begin Actions Buttons */
        const actionNew = ref(route.meta.actionNewRegister);
        const actionEdit = ref(route.meta.actionEditRegister);
        const actionShow = ref(route.meta.actionShowRegister);
        /* End Actions Buttons */
        
        const tableData = ref<Array<User>>([]);
        const initiusers = ref<Array<User>>([]);       
  
        onMounted(async () => {        
          try {
            const user = await userStore.getAllUsers();
            tableData.value = user.data;
            initiusers.value.splice(0, tableData.value.length, ...tableData.value);
            skeletonLoading.value=false;
          }finally{}        
        });
  
        const searchItems = (search) => {
          let results: Array<User> = []
          let searchableKeys = ["userUserName", "userEmail", "_userRole", "userName"];
          useSearchItems(search, results, tableData, initiusers, searchableKeys);
        };  
   
        const sort = (sort: Sort) => {
          useSort(sort, tableData)
        };

        const sendPassword = (userId) => {
          Swal.fire({
            title: t("areYouSure"),
            text: t("sendPasswordText"),
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#7059d9',
            cancelButtonColor: '#f1416c',
            confirmButtonText: t("sendPasswordConfirmText"),
            cancelButtonText: t("cancel")
          }).then((result) => {
  
            if (result.isConfirmed) {              
              userStore.sendUserPassword(userId);
                //Success
                Swal.fire(
                  t('sendPasswordMsgTitle'),
                  t('sendPasswordMsgText'),
                  'success'
                  )
            }
          })
        }
  
        const confirmDelete = (userId) => {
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
                userStore.deleteUser(userId);
                for (let i = 0; i < tableData.value.length; i++) {
                  if (tableData.value[i].userId === userId) {
                    tableData.value.splice(i, 1);
                  }
                }
                Swal.fire(
                  t("deletedMsgTitle"),
                  t("deletedMsgText"),
                  'success'
                  )
            }
          })
        }
    
        return {
          actionNew,
          actionEdit,
          actionShow,
          skeletonLoading,
          tableData,
          tableHeader,
          searchItems,
          sort,
          confirmDelete,
          sendPassword,
          t
        };
      },
    });
    </script>
    