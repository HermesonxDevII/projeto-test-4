import { ref } from "vue";
import { defineStore } from "pinia";
import ApiService from "@/core/services/ApiService";

export const useAuthUserStore = defineStore("authUser", () => {
  const errors = ref({});

  function setError(error: any) {
    errors.value = { ...error };
  }

  function me() {
    return ApiService.get("auth/me/")
      .then(({ data }) => {
        return data;
      }).catch(({ response }) => {
        setError(response.data.errors);        
      });
  }

  function changeUserLang(userId: string, language: string) {
    return ApiService.post("v1/users/change_language/" + userId, {
      lang: language
    }).then(({ data }) => {
      setError([]);
      return data;
    }).catch(({ response }) => {
      setError(response.data.errors);        
    });
  }

  return {
    me,
    changeUserLang,
    errors,
  };
});