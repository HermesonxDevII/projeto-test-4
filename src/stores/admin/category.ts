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

function createCategory(data) {
    return ApiService.post("v1/admin/categories", data)
      .then(({ data }) => {
        setError([]);
        if(data.category.categoryId)
          //
        return data;
      })
      .catch(({ response }) => {
        setError(response.data.errors);        
      });
  }

  function updateCategory(categoryId, data) {
    return ApiService.put("v1/admin/categories/" + categoryId, data)
      .then(({ data }) => {
        setError([]);      
        return data;
      })
      .catch(({ response }) => {
        setError(response.data.errors);
      });
  }

  function deleteCategory(categoryId) {
    return ApiService.delete("v1/admin/categories/" + categoryId)
      .then(({ data }) => {
        setError([]);     
        return data;
      })
      .catch(({ response }) => {
        return response.data;
      });
  }

  function categories() {
    return ApiService.get("v1/admin/categories")
    .then(({ data }) => {
        return data;

    }).catch(({ response }) => {
        setError(response.data.errors);        
      });
  }

  function getCategoryById(categoryId) {
    return ApiService.get("v1/admin/categories/" + categoryId)
    .then(({ data }) => {        
      return data;
    }).catch(({ response }) => {
        setError(response.data.errors);        
      });
  }

  return {
    errors,
    createCategory,
    categories,
    updateCategory,
    getCategoryById,
    deleteCategory
  };
});
