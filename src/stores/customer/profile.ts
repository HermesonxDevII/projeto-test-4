import { ref } from "vue";
import { defineStore } from "pinia";
import ApiService from "@/core/services/ApiService";

export interface User {
  userId:string;
  userRoleId:string;
  userName:string;
  userEmail: string;
  userUserName:string;
  userPhotoProfile:string;
  userAddress?: string;
  userNeighborhood?: string;
  userNumber?: string;
  userComplement?: string;
  userState?: string;
  userCity?: string;
  userZipcode?: string;
}

export const useProfileStore = defineStore("profile", () => {
  const errors = ref({});
  function setError(error: any) {
    errors.value = { ...error };
  }

  function updateUser(userId, data) {
    return ApiService.put("v1/customer/users/" + userId, data)
      .then(({ data }) => {
        setError([]);      
        return data;
      })
      .catch(({ response }) => {
        setError(response.data.errors);
      });
  }

  function removeAvatarUser(userId) {
    return ApiService.delete("v1/customer/users/upload/" + userId)
      .then(({ data }) => {
        setError([]);
        return data;
      })
      .catch(({ response }) => {
        setError(response.data.errors);        
      });
  }

  function me() {
    return ApiService.get("auth/me/")
    .then(({ data }) => {        
      return data;
    }).catch(({ response }) => {
        setError(response.data.errors);        
      });
  }

  return {
    updateUser,
    me,
    removeAvatarUser,
    errors,
  };
});
