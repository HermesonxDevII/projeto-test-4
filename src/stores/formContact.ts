import { ref } from "vue";
import { defineStore } from "pinia";
import ApiService from "@/core/services/ApiService";

export const useFormContactStore = defineStore("formContact", () => {
  const errors = ref({});

  function setError(error: any) {
    errors.value = { ...error };
  }

  function sendMessage(data) {
    return ApiService.post("v1/contact/send-form", data)
      .then(({ data }) => {
        setError([]); 
        return data;
      }).catch(({ response }) => {
        setError(response.data.errors);        
      });
  }

  return {
    sendMessage,
    errors,
  };
});