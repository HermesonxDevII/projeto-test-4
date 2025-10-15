<template>
  <div class="modal modal-fullscreen filtro" js-modal="filtro" id="pagina">
    <div class="modal-conteudo">
      <div class="topo">
        <div class="container">
          <div class="grid">
            <a href="" @click.prevent="$emit('closeModal')">
              <svg width="10" height="18" viewBox="0 0 10 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 17L1 9L9 1" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </a>
            <h1>{{ t('filter') }}</h1>
            <div></div>
          </div>
        </div>
      </div>

      <div class="container">
        <form action="">

          <div class="filtrar">

            <div class="item" js-item-filtrar>
              <h3>{{ t('disponibility') }}</h3>

              <label>
                <input type="checkbox" value="todos" @input="checkAllHandler">
                <span>{{ t('allWeekdays') }}</span>
              </label>
              <label>
                <input type="checkbox" value="mon" v-model="filtersData.weekDays" @change="changeFilters">
                <span>{{ t('monday') }}</span>
              </label>
              <label>
                <input type="checkbox" value="thu" v-model="filtersData.weekDays" @change="changeFilters">
                <span>{{ t('tuesday') }}</span>
              </label>
              <label>
                <input type="checkbox" value="wed" v-model="filtersData.weekDays" @change="changeFilters">
                <span>{{ t('wednesday') }}</span>
              </label>
              <label>
                <input type="checkbox" value="tue" v-model="filtersData.weekDays" @change="changeFilters">
                <span>{{ t('thursday') }}</span>
              </label>
              <label>
                <input type="checkbox" value="fri" v-model="filtersData.weekDays" @change="changeFilters">
                <span>{{ t('friday') }}</span>
              </label>
              <label>
                <input type="checkbox" value="sat" v-model="filtersData.weekDays" @change="changeFilters">
                <span>{{ t('saturday') }}</span>
              </label>
              <label>
                <input type="checkbox" value="sun" v-model="filtersData.weekDays" @change="changeFilters">
                <span>{{ t('sunday') }}</span>
              </label>
              
            </div>

            <div class="item" js-item-filtrar>
              <h3>Período</h3>

              <label>
                <input type="checkbox" value="todos" @input="checkAllHandler">
                <span>{{ t('allPeriods') }}</span>
              </label>
              <label>
                <input type="checkbox" value="morn" v-model="filtersData.periods" @change="changeFilters">
                <span>{{ t('morning') }}</span>
              </label>
              <label>
                <input type="checkbox" value="after" v-model="filtersData.periods" @change="changeFilters">
                <span>{{ t('afternoon') }}</span>
              </label>
              <label>
                <input type="checkbox" value="night" v-model="filtersData.periods" @change="changeFilters">
                <span>{{ t('night') }}</span>
              </label>
              <label>
                <input type="checkbox" value="dawn" v-model="filtersData.periods" @change="changeFilters">
                <span>{{ t('dawn') }}</span>
              </label>
              
            </div>

            <div class="item" v-if="!hideStatus" js-item-filtrar>
              <h3>Status</h3>

              <label>
                <input type="checkbox" value="todos" @input="checkAllHandler">
                <span>{{ t('allStatus') }}</span>
              </label>
              <label>
                <input type="checkbox" value="available" v-model="filtersData.status" @change="changeFilters">
                <span>{{ t('available') }}</span>
              </label>
              <label>
                <input type="checkbox" value="used" v-model="filtersData.status" @change="changeFilters">
                <span>{{ t('used') }}</span>
              </label>
              <!-- <label>
                <input type="checkbox" value="pending">
                <span>Pendente</span>
              </label> -->
              
            </div>

          </div>

        </form>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, onBeforeMount, ref } from 'vue';
import { useI18n } from "vue-i18n";

export default defineComponent({
  name: "filter-modal",
  props: {
    hideStatus: {
      type: Boolean
    },
    filtersValue: {
      type: Object
    }
  },
  emits: ['filtersHandler', 'closeModal'],
  setup(props, { emit }) {
    const { t } = useI18n();
    const hideStatus = ref(false);

    const filtersData = ref({
      weekDays: [],
      periods: [],
      status: []
    });

    onBeforeMount(() => {
      hideStatus.value = props.hideStatus;

      if (props.filtersValue) {
        filtersData.value.weekDays = props.filtersValue.weekDays;
        filtersData.value.periods = props.filtersValue.periods;
        filtersData.value.status = props.filtersValue.status;
      }
    });

    const checkAllHandler = (e) => {
      let element = e.target;
      let checkboxes = element.closest('[js-item-filtrar]').querySelectorAll('input[type="checkbox"]:not([value="todos"])');
      
      checkboxes.forEach(function(checkbox) {
        checkbox.checked = element.checked;
      });
    }

    const changeFilters = () => {
      emit('filtersHandler', filtersData.value);
    }

    return {
      checkAllHandler,
      filtersData,
      changeFilters,
      hideStatus,
      t
    }
  }
});
</script>

<style scoped>
.modal-fullscreen {
  padding: 0;
}
.modal-fullscreen .modal-conteudo {
  height: 100%;
  border-radius: 0;
  padding: 0;
  overflow-y: auto;
}
</style>