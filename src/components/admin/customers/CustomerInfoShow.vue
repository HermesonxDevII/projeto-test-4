<template>  
      <div class="card mb-5 mb-md-5">
        <div class="card-body pt-9 pb-9">
          <div class="d-sm-flex flex-sm-stack flex-wrap">
            <div class=" mb-5 mb-sm-0" v-if="customerAvatar">
              <div class="symbol symbol-100px symbol-circle">
                <img :src="customerAvatar" alt="" />
              </div>
            </div>
            <div class="me-5 mb-5 mb-sm-0">
                <div class="card-title"><h5 class="fw-bold">{{ t('name') }}</h5></div>
                <div class="text-gray-600 fw-semobold fs-6"> {{ customerInfo?.customerName }} </div>
            </div>
            <div class="me-5 mb-5 mb-sm-0">
                <div class="card-title"><h5 class="fw-bold">{{ t('email') }}</h5></div>
                <div class="text-gray-600 fw-semobold fs-6">{{ customerInfo?.customerEmail }}</div>
            </div>
            <div class="me-5 mb-5 mb-sm-0">
                <div class="card-title"><h5 class="fw-bold">{{ t('country') }}</h5></div>
                <div class="text-gray-600 fw-semobold fs-6 d-flex align-items-center">
                  <img class="character-label-icon" :src="customerInfo?.customerCountry.countryFlag" />
                  {{ customerInfo?.customerCountry.countryName }}
                </div>
            </div>
            <div class="me-5 mb-5 mb-sm-0">
                <div class="card-title"><h5 class="fw-bold">{{ t('phone') }}</h5></div>
                <div class="text-gray-600 fw-semobold fs-6">+{{ customerInfo?.customerCountry.countryCode }} {{ customerInfo?.customerPhone }} </div>
            </div>
            <div class="me-5 mb-5 mb-sm-0" v-if="customerInfo?.customerCountry.countryId == 31">
                <div class="card-title"><h5 class="fw-bold">CPF</h5></div>
                <div class="text-gray-600 fw-semobold fs-6">{{ customerInfo?.customerCpf }}</div>
            </div>
            <div class="me-5 mb-5 mb-sm-0">
                <div class="card-title"><h5 class="fw-bold">{{ t('address') }}</h5></div>
                <div class="text-gray-600 fw-semobold fs-6">
                  {{ customerInfo?.customerAddress }} - 
                  {{ customerInfo?.customerNumber }} {{ ` / ${customerInfo?.customerComplement ?? ''}`}} 
                  {{ customerInfo?.customerCity }} 
                  {{ customerInfo?.customerState }}
                </div>
            </div>
            <div class="">
                <a :href="`${actionEdit}/${customerId}`" title="Edit" class="btn btn-icon btn-sm btn-primary me-2"><i class="bi bi-pencil fw-bold fs-3"></i></a>
            </div>
          </div>
        </div>
      </div>  
</template>      
<script lang="ts">
    import { defineComponent} from "vue";
    import { useI18n } from "vue-i18n";

    export default defineComponent({
        name: "show-info-customer",
        props:{
          customerInfo:Object,
          customerAvatar:String,
          actionEdit:String,
          customerId:String
        },
        emits:['selected-vouchers', 'on-page-change'],
        setup() {
          const { t } = useI18n();

          return {
            t
          };
        }
      });
      </script>
      
<style scoped>
  .character-label-icon {
    margin-right: .5rem;
  }
</style>