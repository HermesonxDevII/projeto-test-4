<template>
  <div>
     <div class="card bg-transparent">
      <div :class="`card-header border-0 pe-0 ps-0 ${aditionaClass}`">
      <!--begin::Card toolbar-->
      <div class="card-toolbar ps-0 d-flex flex-sm-row flex-column flex-stack container-fluid">
          <div class="page-title d-flex flex-column justify-content-center flex-wrap me-3" >
            <h1 class="page-heading d-flex text-dark fw-bold fs-3 flex-column justify-content-center">{{ toolbarTitleDatatable }}</h1>            
          </div>
          <!--begin::Search Multiselect-->
          <div class="d-flex flex-sm-row flex-column align-items-center gap-2 gap-lg-3 w-sm-auto w-100">            
            
            <div class="d-flex align-items-center position-relative w-sm-auto w-100"> 
                <Multiselect 
                v-if="dropDownToolData"
                class="toolbar_multiselect w-sm-300px w-100 bg-white rounded border-0 p-0 form-control-sm form-control-solid fs-6 fs-5" 
                v-model="dropDownToolBar.value" 
                v-bind="dropDownToolBar"
                @input="settMultiselect"
                >
                </Multiselect>
            </div>
         
            <div class="d-flex align-items-center position-relative w-sm-auto w-100" v-if="showSearchInputText">          
              <input type="text" v-model="search" class="form-control form-control-sm form-control-solid mw-sm-250px h-sm-42px bg-white p-3 ps-4 pe-12" :placeholder="placeHolderFunc()"/>
              <a href="#" class="btn btn-sm btn-icon btn-primary p-0 w-25px h-25px ms-n10"><i class="bi bi-search fs-6 p-0"></i></a>
            </div>                     
            <a
              v-if="actionNew"
              :href="actionNewFunc()"
              class="btn btn-sm w-sm-125px w-100 fw-bold btn-success p-3 ps-5 pe-5 ms-sm-4 ms-2"
              >{{ buttonTitle }}</a
            >
            <a
              v-if="actionModal!=''"
              :href="actionModalFunc()"
              class="btn btn-sm w-sm-125px w-100 fw-bold btn-success p-3 ps-5 pe-5 ms-sm-4 ms-2"
              data-bs-toggle="modal" data-bs-target="#actionModal"
              >{{ buttonModalTitle }}</a
            >
            <!-- Slot for Additional Actions -->
            <slot name="actions"></slot>
            <a
              v-if="actionValidateVoucher"
              :href="actionModalFunc()"
              class="btn btn-sm w-sm-125px w-100 fw-bold btn-success p-3 ps-5 pe-5 ms-sm-4 ms-2"
              data-bs-toggle="modal" data-bs-target="#validateVoucherModal"
              >{{ buttonActionValidateVoucherTitle }}</a
            >
            
          </div>
          <!--end::Search-->
      </div>
      <!--end::Card toolbar-->
    </div>
    </div>

    <div class="modal fade" tabindex="-1" id="actionModal">
      <div class="modal-dialog mw-650px">
        <!-- Load Periods-->
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title fs-2"></h5>
            <!--begin::Close-->
            <div
              class="btn btn-sm btn-icon btn-active-color-primary"
              data-bs-dismiss="modal"
              aria-label="Close"
            >
            <KTIcon icon-name="cross" icon-class="fs-1" />
            </div>
            <!--end::Close-->
          </div>
          <div class="modal-body">
            <div>
              <h2 class="fs-1 text-center text-primary-active">{{ modalTitle }}</h2> 

              <div 
                      class="d-flex flex-center mt-10 flex-row"
                    ref="inputRef"
                    id="kt_share_earn_link_input"
                    >
                  <div 
                    v-for="digit in actionModal.split('')" 
                    class="border border-gray-300 border-solid rounded min-w-35px py-3 px-4 me-3 mb-3"
                    >
                  <div class="fs-1 text-gray-800 fw-bold">{{ digit }}</div>
                </div>                
              </div>
              <div class="d-flex flex-center flex-row mt-2">
                <button 
                ref="copyButtonRef" 
                type="button" 
                class="btn btn-bg-light btn-active-light-primary"
                data-clipboard-target="#kt_share_earn_link_input"
                >
                {{ modalDescription }}</button> 
              </div> 
            </div>        
          </div>
          <div class="modal-footer">
            <button
              type="button"
              class="btn btn-light"
              data-bs-dismiss="modal"
            >
              {{ t('close') }}
            </button>
          </div>
        </div>
        <!-- End Action Modal --> 
  </div>
    </div>

    <ModalValidateVoucher v-if="actionValidateVoucher"/>
 
</div>
</template>

<script lang="ts">
import { defineComponent, ref, watch, onBeforeUpdate, onMounted } from "vue";
import Multiselect from "@vueform/multiselect";
import arraySort from "array-sort";
import ClipboardJS from "clipboard";
import ModalValidateVoucher from "@/components/modals/company/ModalValidateVoucher.vue";
import { useI18n } from "vue-i18n";

export default defineComponent({
    name: "toolbar-datatable",
    emits:['search-datatable', 'dropdown-search'],
    props:{
      typeSelect:{
        type:String, 
        required:false, 
        default:"multiple"
      },
      disabledSelect:{
        type:Boolean, 
        required:false, 
        default:false
      },
      actionModal:{
        type:String, 
        required:false, 
        default:""
      },
      actionNew:{
        type:String, 
        required:false
      },
      actionValidateVoucher:{
        type:Boolean,
        required:false,
        default:false
      },
      dropDownPlaceHolder:String,
      dropDownToolData:Object,
      placeHolder:String,
      buttonTitle:{
        type:String,
        required:false
      },   
      buttonActionValidateVoucherTitle:{
        type:String,
        required:false
      },    
      buttonModalTitle:{
        type:String,
        required:false
      },
      modalTitle:{
        type:String,
        required:false
      },
      modalDescription:{
        type:String,
        required:false
      },
      aditionaClass:{
        type:String,
        default:"mt-md-n20"
      },
      toolbarTitleDatatable:{
        type:String,
        default:""
      },
      showSearchInputText:{
        type:Boolean,
        default:true
      }
    },
    components:{
      Multiselect,
      ModalValidateVoucher
    },
    setup(props,{emit}) {
        const { t } = useI18n();
        const search = ref<string>("");
        const dropDownToolBar = ref();
        const dropDownToolBarSelected = ref([]);
        const dropDownToolData = ref();
        const copyButtonRef = ref<null | HTMLElement>(null);
        const inputRef = ref<null | HTMLElement>(null);

        dropDownToolBar.value = {
                                  mode: props.typeSelect,
                                  value:[],
                                  loading:true,
                                  disabled: props.disabledSelect,
                                  maxHeight:300
                                };

        onBeforeUpdate(() => {      
          dropDownToolData.value = props.dropDownToolData;
          arraySort(dropDownToolData.value, "label", {reverse: false});
          dropDownToolBar.value.options = dropDownToolData.value;
          dropDownToolBar.value.placeholder = props.dropDownPlaceHolder;
          dropDownToolBar.value.loading = false;
        });

        onMounted(() => {
            const clipboard = new ClipboardJS(copyButtonRef.value as Element);
            clipboard.on("success", function (e) {
              const buttonCaption = copyButtonRef.value?.innerHTML;

              if (copyButtonRef.value) {
                copyButtonRef.value.innerHTML = `${t('copied')}!`;
              }

              setTimeout(function () {
                if (copyButtonRef.value && buttonCaption) {
                  copyButtonRef.value.innerHTML = buttonCaption;
                }
              }, 3000); 

            });
        })

        const actionNewFunc = () => {          
            return props.actionNew; 
        };

        const actionModalFunc = () => {          
            return props.actionNew; 
        };        

        const placeHolderFunc = () => {          
            return props.placeHolder; 
        };

        const settMultiselect = (e)=>{
          dropDownToolBarSelected.value = e;
        };

        //fico observado se o disabledSelect foi alterado no componente filho para desabilitar o select
        watch(() => props.disabledSelect, (newVal) => {
          if (dropDownToolBar.value) {
            dropDownToolBar.value.disabled = newVal;
          }
        });

        watch(dropDownToolBarSelected, (value) => {
          emit("dropdown-search", value);
        });

        watch(search, (value) => {
            emit("search-datatable", {value}) 
        });
        
        return {
        search,
        actionNewFunc,
        actionModalFunc,
        placeHolderFunc,
        dropDownToolBar,
        settMultiselect,
        dropDownToolBarSelected,
        copyButtonRef,
        inputRef,
        t
      };
    }
})
</script>