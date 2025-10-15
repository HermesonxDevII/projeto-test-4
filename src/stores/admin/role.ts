import { ref } from "vue";
import { defineStore } from "pinia";
import ApiService from "@/core/services/ApiService";

export interface Role {
  roleName?:String;
  roleId?:String;
}

export const useRoleStore = defineStore("role", () => {
  const errors = ref({});

  function setError(error: any) {
    errors.value = { ...error };
  }

  function getAllRoles() {
    return ApiService.get("v1/admin/roles")
    .then(({ data }) => {
        return data;

    }).catch(({ response }) => {
        setError(response.data.errors);        
      });
  }

  function getRoleById(roleId) {
    return ApiService.get("v1/admin/roles/" + roleId)
    .then(({ data }) => {        
      return data;
    }).catch(({ response }) => {
        setError(response.data.errors);        
      });
  }

  return {
    errors,
    getAllRoles,
    getRoleById,
  };
});
