import { ref } from "vue";
import { defineStore } from "pinia";
import ApiService from "@/core/services/ApiService";

export const useDashboardStore = defineStore("dashboard", () => {
    const errors = ref({});

    function setError(error: any) {
        errors.value = { ...error };
    }

    function dashboardData(monthInterval = 1) {
        return ApiService.get("v1/company/dashboard/" + monthInterval)
        .then(({ data }) => {
            return data;

        }).catch(({ response }) => {
            setError(response.data.errors);
        });
    }

    return {
        errors,
        dashboardData,
    };
});
