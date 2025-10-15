import { ref } from "vue";
import { defineStore } from "pinia";
import ApiService from "@/core/services/ApiService";

export interface Category {
  categoryName?:String;
  categoryId?:String;
}

export const useCategoryStore = defineStore("category", () => {
  const errors = ref({});

  function setError(error: any) {
    errors.value = { ...error };
  }

  function categories() {
    return ApiService.get("v1/partner/categories")
      .then(({ data }) => {
        return data;
      }).catch(({ response }) => {
        setError(response.data.errors);        
      });
  }

  return {
    errors,
    categories,
  };
});
