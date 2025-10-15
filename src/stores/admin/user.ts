import { ref } from "vue";
import { defineStore } from "pinia";
import ApiService from "@/core/services/ApiService";

export interface User {
  userId:string;
  userRoleId:string;
  companyId?:string;
  userName:string;
  userAbout:string;
  userEmail: string;
  userUserName:string;
  userPhotoProfile:string;
  partnerInfo?: {
    countPartnerGuide: string;
    partnerAddress?: string;
    partnerBankAccount?: string;
    partnerBankBranch?: string;
    partnerBankCode?: string;
    partnerCity?: string;
    partnerCnpj?: string;
    partnerComplement?: string;
    partnerCpf?: string;
    partnerEmail?: string;
    partnerId: string;
    partnerName: string;
    partnerNeighborhood?: string;
    partnerNumber?: string;
    partnerPhone?: string;
    partnerPixKey?: string;
    partnerSplitStripe: boolean;
    partnerState?: string;
    partnerUserId: string;
    partnerZipcode?: string;
    partnerCountry: {
      countryId: string;
      countryName: string;
      countryCode: string;
      countryFlag: string;
    }
  }
  _userRole:string;
}

export const useUserStore = defineStore("user", () => {
  const errors = ref({});
  function setError(error: any) {
    errors.value = { ...error };
  }

  function getAllUsers(id="") {
      return ApiService.get("v1/admin/users/"+id)
      .then(({ data }) => {        
        return data;
      }).catch(({ response }) => {
          setError(response.data.errors);        
        });
  }

  function deleteUser(userId) {
    return ApiService.delete("v1/admin/users/" + userId)
      .then(({ data }) => {
        setError([]);     
        return data;
      })
      .catch(({ response }) => {
        return response.data;
      });
  }

  function createUser(data) {
    return ApiService.post("v1/admin/users", data)
      .then(({ data }) => {
        setError([]);      
        return data;
      })
      .catch(({ response }) => {
        setError(response.data.errors);
      });
  }

  function updateUser(userId, data) {
    return ApiService.put("v1/admin/users/" + userId, data)
      .then(({ data }) => {
        setError([]);      
        return data;
      })
      .catch(({ response }) => {
        setError(response.data.errors);
      });
  }

  function getUserById(userId) {
    return ApiService.get("v1/admin/users/" + userId)
    .then(({ data }) => {        
      return data;
    }).catch(({ response }) => {
        setError(response.data.errors);        
      });
  }

  function removeAvatarUser(userId) {
    return ApiService.delete("v1/admin/users/upload/" + userId)
      .then(({ data }) => {
        setError([]);
        return data;
      })
      .catch(({ response }) => {
        setError(response.data.errors);        
      });
  }

  function sendUserPassword(userId) {
    return ApiService.post("v1/admin/users/send_password/", { "userId" : userId })
      .then(({ data }) => {
        setError([]);
        return data;
      })
      .catch(({ response }) => {
        setError(response.data.errors);        
      });
  }

  return {
    getAllUsers,
    createUser,
    updateUser,
    deleteUser,
    getUserById,
    removeAvatarUser,
    sendUserPassword,
    errors,
  };
});
