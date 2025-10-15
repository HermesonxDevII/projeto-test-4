import { ref } from "vue";
import { defineStore } from "pinia";
import ApiService from "@/core/services/ApiService";

export const useDashboardStore = defineStore("dashboard", () => {
    const errors = ref({});

    function setError(error: any) {
        errors.value = { ...error };
    }

    function dashboardData(monthInterval = 1) {
        let route = "v1/customer/dashboard";

        if (monthInterval !== -1) {
            route += `/${monthInterval}`;
        }

        return ApiService.get(route)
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
