<template>
  <div class="modal codigo-do-guia denunciar-cupom" js-modal="denunciar-cupom">
    <div class="modal-conteudo">
      <button class="close" @click="closeModal">
        <img src="@/assets/mobile/images/close.svg" alt="">
      </button>

      <h2>{{ modalTitle }}</h2>

      <VForm 
        novalidate
        @submit="onSubmitComplaint"
        :validation-schema="complaintValidation"
     >
        <Field
          type="hidden"
          name="coupom_id"
          :value="voucherId"
        />
        <Field
          type="hidden"
          name="guide_id"
          :value="guideId"
        />

        <div v-show="step === 1">
          <h6>{{ t('whyDoYouWantToComplainThisVoucher') }}</h6>
          <div 
            v-for="(complaintTopic, index) in complaintTopics" 
            :key="index"
            class="denuncia-topicos-item"
          >
            <Field 
              type="radio" 
              name="complaint_topic_id" 
              :value="complaintTopic.id" 
              class="denuncia-topicos-radio"
              :id="`${complaintTopic}-${index}`"
              v-model="complaintTopicId"
              @click="nextStep"
              @change="onComplaintTopicChange"
            />
            <label :for="`${complaintTopic}-${index}`">{{ `${index + 1} . ${complaintTopic.title}` }}</label>
          </div>
          <a href="" class="cancelar-btn" @click.prevent="closeModal">{{ t('cancel') }}</a>
        </div>
        <div v-show="step === 2">
          <h6 class="comentario-denuncia-titulo">{{ t('complainAboutVoucherLike') }}</h6>
          <p class="comentario-denuncia-desc">"{{ complaintTopicText }}"</p>

          <div class="comentario-denuncia-grupo">
            <Field
              as="textarea"
              name="description"
              class="comentario-denuncia"
              v-model="complaintDescription"
            />
            <label for="" class="comentario-denuncia-label">{{ t('comment') }}</label>
          </div>
          
          <sub class="comentario-denuncia-obs">{{ t('subTextComment') }}</sub>

          <button
            type="submit"
            class="btn vermelho"
          >
            {{ t('sendComplaint') }}
          </button>
          <a
            href=""
            class="btn branco"
            @click.prevent="prevStep"
            v-html="t('back')"
          >
          </a>
        </div>
        <div v-show="step === 3">
          <p class="denuncia-texto-resposta">{{ complaintTextMsg }}</p>

          <button
            type="button"
            class="btn roxo"
            @click.prevent="closeModal"
          >
            {{ t('complaintSucessTextBtn') }}
          </button>
        </div>
      </VForm>
    </div>
  </div>
</template>

<script lang="ts">
import { computed, defineComponent, onBeforeMount, ref } from 'vue';
import { useI18n } from "vue-i18n";
import { ErrorMessage, Field, Form as VForm } from "vee-validate";
import { useVoucherStore } from '@/stores/customer/voucher';
import * as Yup from "yup";

interface ComplaintTopics { 
  id: Number;
  title: string;
  description?: string;
  order: Number;
}

export default defineComponent({
  name: "report-voucher-modal",
  props: {
    guideId: {
      type: String,
      required: true
    },
    voucherId: {
      type: String,
      required: true
    },
  },
  components: {
    ErrorMessage,
    Field,
    VForm
  },
  emits: ['openVoucherValidatedModal', 'closeModal'],
  setup(props, { emit }) {
    const { t } = useI18n();

    const complaintTopics = ref<ComplaintTopics[]>([]);
    const voucherStore = useVoucherStore();
    const guideId = ref(props.guideId);
    const voucherId = ref(props.voucherId);
    const complaintTopicId = ref();
    const complaintDescription = ref('');
    const complaintTopicText = ref('');

    const step = ref(1);

    const complaintTextMsg = ref('');

    const modalTitle = ref(t('reportVoucher'));

    onBeforeMount(async () => {        
      try {
        /* Begin Load User */
        const { data } = await voucherStore.getComplaintTopics();

        complaintTopics.value = data;
        /* End Load User */
      } finally {}
    });

    const prevStep = () => {
      step.value--;
    }

    const nextStep = () => {
      step.value++;
    }

    /* Begin validate form */
    const complaintValidation = computed(() => Yup.object().shape({
      coupom_id: Yup.string()
        .required(t("customRequiredValidation", { field: t("voucher") }))
        .label(t("voucher")),
      guide_id: Yup.string()
        .required(t("customRequiredValidation", { field: t("guide") }))
        .label(t("guide")),
      complaint_topic_id: Yup.string()
        .required(t("customRequiredValidation", { field: t("complaintTopic") }))
        .label(t("complaintTopic")),
      description: Yup.string()
        .nullable()
        .label(t("description")),
    }));
    /* End validate form */

    const resetForm = () => {
      step.value = 1;
      modalTitle.value = t('reportVoucher');
      complaintTopicId.value = '';
      complaintDescription.value = '';
      complaintTopicText.value = '';
    }

    /* Begin submit form */
    const onSubmitComplaint = async (values: any) => {

      const data = await voucherStore.sendComplaint(values);      
      const error = Object.values(voucherStore.errors);

      step.value = 3;

      if ((!error || error.length == 0) && data?.status == 201){
        modalTitle.value = t('complaintSuccessTitleMsg');
        complaintTextMsg.value = t('complaintSuccessTextMsg');
        return;
      }

      modalTitle.value = t('complaintErrorTitleMsg');
      complaintTextMsg.value = t('complaintErrorTextMsg');
    };
    /* End submit form */

    const closeModal = () => {
      resetForm();

      emit('closeModal');
    }

    const onComplaintTopicChange = () => {
      const selectedComplaintTopic = complaintTopics.value.find(topic => topic.id == complaintTopicId.value);

      complaintTopicText.value = selectedComplaintTopic?.title || '';
    }

    return {
      t,
      complaintTopics,
      step,
      prevStep,
      nextStep,
      complaintValidation,
      guideId,
      voucherId,
      onSubmitComplaint,
      closeModal,
      modalTitle,
      complaintTextMsg,
      complaintTopicId,
      complaintDescription,
      onComplaintTopicChange,
      complaintTopicText
    }
  }
})
</script>

<style scoped>
.modal.codigo-do-guia h2 {
  margin-bottom: 2rem;
}
.denuncia-topicos-item > label {
  display: flex;
  align-items: center;
  border: solid 1px #e8e8e8;
  border-radius: .5rem;
  padding: .5rem 1rem;
  min-height: 50px;
  margin-top: 1rem;
}
.denuncia-topicos-item > input:checked ~ label {
  color: #7059D9;
  font-weight: 600;
  border: 1.5px solid #7059D9;
  background: #7059d91a;
}
.denuncia-topicos-radio {
  visibility: hidden;
  width: 0;
  height: 0;
  position: absolute;
  top: 0;
  left: 0;
}
.cancelar-btn {
  display: block;
  width: 100%;
  font-family: 'Roboto', sans-serif;
  font-weight: 400;
  font-size: 14px;
  color: #F20F25;
  text-align: center;
  margin-top: 2rem;
}

.comentario-denuncia-grupo {
  position: relative;
  margin: 1.5rem 0 0.5rem;
}
.comentario-denuncia {
  position: relative;
  display: block;
  width: 100%;
  height: 100px;
  border: 1px solid #ABB0B2;
  border-radius: 8px;
  padding: 12px;
  resize: none;
}
.comentario-denuncia-label {
  position: absolute;
  left: 0;
  top: 0;
  margin-top: -8px;
  margin-left: 10px;
  font-size: 12px;
  background-color: #fff;
  padding: 0 4px;
}
.comentario-denuncia-titulo {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: .5rem;
}
.comentario-denuncia-desc {
  font-size: 14px;
}
.comentario-denuncia-obs {
  display: block;
  font-size: 12px;
  margin-bottom: 2rem;
}
.btn.vermelho {
  background-color: #F20F25;
  margin-bottom: 12px;
}
.btn.branco {
  margin-bottom: 0;
}

.denuncia-texto-resposta {
  color: #485558;
  text-align: center;
  font-family: "Roboto", sans-serif;
  font-size: 14px;
  line-height: 22px;
  font-weight: 300;
  line-height: 157.4%;
  margin: 45px 0;
}
</style>