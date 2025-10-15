<template>
    <!--begin::Form-->
    <VForm
            class="form fv-plugins-bootstrap5 fv-plugins-framework"
            novalidate
            @submit="onSubmitCreate"
            :validation-schema="create"
          >
      <div class="card">
        <div class="card-body">           
            <div class="card-header ps-0 border-bottom-0 mb-6">
              <div class="card-title">
                <h2 class="fw-bold">{{ t(`${$route.meta.pageTitle}`) }}</h2>
              </div>
            </div>          
            <div class="row">
              <div class="col-md-6 mb-7">
                  <label class="form-label fs-7">{{ t('categoryName') }}</label>
                  <Field
                  class="form-control"
                  type="text"
                  name="name"
                  autocomplete="off"
                  />
                  <div class="fv-plugins-message-container">
                    <div class="fv-help-block">
                      <ErrorMessage name="name" />
                    </div>
                  </div>
              </div>               
          </div>      
      </div>  
    </div>
       <!--begin::Input group-->
       <div class="row mt-8">
              <!--begin::Col-->
              <div class="col-lg-8 d-flex justify-content-end flex-lg-grow-1">
                <a :href="`${actionList}`" class="btn btn-secondary w-150px me-5">{{ t('cancel') }}</a>
                <button
                id="kt_sign_up_submit"
                ref="submitButton"
                type="submit"
                class="btn btn-lg btn-success w-150px"
              >
                <span class="indicator-label">{{ t('save') }}</span>
                <span class="indicator-progress">
                  {{ t('saving') }}...
                  <span
                    class="spinner-border spinner-border-sm align-middle ms-2"
                  ></span>
                </span>
              </button>
              </div>
              <!--end::Col-->
            </div>        
      </VForm>        
    <!--end::Form-->
    </template>

<script lang="ts">
import { defineComponent, ref, toRefs, reactive, computed} from "vue";
import { ErrorMessage, Field, Form as VForm } from "vee-validate";
import * as Yup from "yup";
import { useCategoryStore} from "@/stores/admin/category";
import {useToast} from 'vue-toast-notification';
import 'vue-toast-notification/dist/theme-sugar.css';
import { useRouter,useRoute } from "vue-router"; 
import { useI18n } from "vue-i18n";

export default defineComponent({
  name: "category-create",   
  components:{
    Field,
    VForm,
    ErrorMessage,
  },
  setup() {
    const { t } = useI18n();
    const state = reactive({
      fileBlob: null,
    });      

    const router = useRouter(); 
    const route = useRoute();   
    const actionList = ref(route.meta.actionList);

    const categoryStore = useCategoryStore();       
    const toast = useToast();
    const submitButton = ref<HTMLButtonElement | null>(null);
    const segmentHidden = ref();   

    const create = computed(() => Yup.object().shape({
      name: Yup.string()
        .required(t("customRequiredValidation", { field: t("categoryName") }))
        .label(t("categoryName"))
    }));
      
    const onSubmitCreate = async (values: any) => {     
        submitButton.value!.disabled = true;
        submitButton.value?.setAttribute("data-kt-indicator", "on");
        const data = await categoryStore.createCategory(values);      
        const error = Object.values(categoryStore.errors);

        if ((!error || error.length == 0) && data.category.categoryId) {
        toast.success(
          t("successfullySaved"),
            {
            duration:2000,
            position:"top-right",
            pauseOnHover:true
            }
        );

        router.push({ name: 'list_category' })

        } else {
        toast.error(          
            t("errorCreating") + error,
            {
            duration:5000,
            position:"top-right",
            pauseOnHover:true
            }
        );        
        }
        submitButton.value?.removeAttribute("data-kt-indicator");
        submitButton.value!.disabled = false;
    };

    return {
      ...toRefs(state),
      create,
      onSubmitCreate,
      submitButton,
      segmentHidden,
      actionList,
      t
  };
  }
});

</script>