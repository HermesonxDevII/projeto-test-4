import { ref } from "vue";
import { defineStore } from "pinia";
import ApiService from "@/core/services/ApiService";

export interface Segment {
  segmentName?:String;
  segmentId?:String;
}

export const useSegmentStore = defineStore("segment", () => {
  const errors = ref({});

  function setError(error: any) {
    errors.value = { ...error };
  }


  function segments() {
    return ApiService.get("v1/company/segments")
    .then(({ data }) => {
        return data;

    }).catch(({ response }) => {
        setError(response.data.errors);        
      });
  }

  function getSegmentById(segmentId) {
    return ApiService.get("v1/company/segments/" + segmentId)
    .then(({ data }) => {        
      return data;
    }).catch(({ response }) => {
        setError(response.data.errors);        
      });
  }

  return {
    errors,
    segments,
    getSegmentById,
  };
});
