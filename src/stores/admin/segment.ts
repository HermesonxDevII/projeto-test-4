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

function createSegment(data) {
    return ApiService.post("v1/admin/segments", data)
      .then(({ data }) => {
        setError([]);
        if(data.segment.segmentId)
          //
        return data;
      })
      .catch(({ response }) => {
        setError(response.data.errors);        
      });
  }

  function updateSegment(segmentId, data) {
    return ApiService.put("v1/admin/segments/" + segmentId, data)
      .then(({ data }) => {
        setError([]);      
        return data;
      })
      .catch(({ response }) => {
        setError(response.data.errors);
      });
  }

  function deleteSegment(segmentId) {
    return ApiService.delete("v1/admin/segments/" + segmentId)
      .then(({ data }) => {
        setError([]);     
        return data;
      })
      .catch(({ response }) => {
        return response.data;
      });
  }

  function segments() {
    return ApiService.get("v1/admin/segments")
    .then(({ data }) => {
        return data;

    }).catch(({ response }) => {
        setError(response.data.errors);        
      });
  }

  function getSegmentById(segmentId) {
    return ApiService.get("v1/admin/segments/" + segmentId)
    .then(({ data }) => {        
      return data;
    }).catch(({ response }) => {
        setError(response.data.errors);        
      });
  }

  return {
    errors,
    createSegment,
    segments,
    getSegmentById,
    updateSegment,
    deleteSegment
  };
});
