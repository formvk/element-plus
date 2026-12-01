<template>
  <OptionsProvider>
    <div :style="stackStyle">
      <Form :form="form" layout="vertical" @auto-submit="handleAutoSubmit">
        <SchemaField :schema="schema" />
        <Submit>提交</Submit>
      </Form>
      <pre v-if="result" :style="preStyle">{{ result }}</pre>
    </div>
  </OptionsProvider>
</template>

<script setup lang="ts">
import { Form, Submit, arrayComponents, fieldComponents, voidComponents } from '@formvk/element-plus'
import { connect, createForm, createSchema, createSchemaOptions, mapProps, SchemaField } from '@formvk/vue'
import { ElInputNumber, ElOption, ElSelect } from 'element-plus'
import { defineComponent, h, ref } from 'vue'
import type { PropType } from 'vue'

interface IPriceValue {
  amount?: number
  currency?: string
}

const PriceInputBase = defineComponent({
  name: 'PriceInput',
  props: {
    modelValue: { type: Object as PropType<IPriceValue>, default: undefined },
  },
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    return () => {
      const current = props.modelValue ?? {}
      return h('div', { style: { display: 'flex', gap: '8px' } }, [
        h(ElInputNumber, {
          modelValue: current.amount,
          style: { flex: '1 1 auto' },
          'onUpdate:modelValue': (amount: number | undefined) => {
            emit('update:modelValue', { ...current, amount })
          },
        }),
        h(
          ElSelect,
          {
            modelValue: current.currency ?? 'CNY',
            style: { width: '90px' },
            'onUpdate:modelValue': (currency: string) => {
              emit('update:modelValue', { ...current, currency })
            },
          },
          {
            default: () => [h(ElOption, { label: '¥', value: 'CNY' }), h(ElOption, { label: '$', value: 'USD' })],
          }
        ),
      ])
    }
  },
})

// 通过 connect 注入 modelValue / onUpdate:modelValue，mapProps 负责把字段状态映射到组件
const PriceInput = connect(
  PriceInputBase,
  mapProps((props: any) => props)
)

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: { ...fieldComponents, PriceInput },
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

const schema = createSchema({
  product: f.Input({ title: '商品名称', required: true }),
  price: f.PriceInput({ title: '价格', required: true }),
})

const form = createForm()
const result = ref('')
const stackStyle = { display: 'grid', gap: '12px' }
const preStyle = {
  margin: 0,
  padding: '12px',
  borderRadius: '6px',
  background: 'var(--vp-c-bg-soft, #f5f5f5)',
  fontSize: '12px',
}

const handleAutoSubmit = (values: any) => {
  result.value = JSON.stringify(values)
}
</script>
