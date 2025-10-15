<template>
    <el-input
        ref="inputRef"
        autocomplete="off"
        v-model="formattedValue"
    />
  </template>  
  <script lang="ts">
  import { computed, defineComponent, ref, watch} from "vue";
  import { useCurrencyInput, type CurrencyInputOptions } from "vue-currency-input";  
  export default defineComponent({
    name: "CurrencyInput",
    props:{
        modelValue: Number,
        options: {type:Object, default:{}},
        currency: String
    },
    setup(props) {
      
        let optionsKeys = Object.entries(props.options)

        let options =  {
            "locale": "pt-BR",
            "currency": "BRL",
            "valueRange": {
                "min": 0,
                "max": 5000
            },
            "precision": 2,
            "hideCurrencySymbolOnFocus": false,
            "hideGroupingSeparatorOnFocus": false,
            "hideNegligibleDecimalDigitsOnFocus": false,
            "autoDecimalDigits": true,
            "useGrouping": true,
            "accountingSign": false
        };

        if(optionsKeys.length > 0) {
            optionsKeys.map(function(item){
                options[item[0]] = item[1];
            });
        }

        const { inputRef, formattedValue, setOptions } = useCurrencyInput(options);

        watch(
            () => props.currency,
            (currency) => {
                let newOptions = {
                    ...options,
                    currency,
                    locale: currency === 'brl' ? 'pt-BR' : 'en-US'
                }

                setOptions((newOptions as CurrencyInputOptions));
            }
        );

        return { 
            inputRef, 
            formattedValue 
        };
    },
  });
  </script>