<template>
  <OptionsProvider>
    <div :style="stackStyle">
      <div :style="controlStyle">
        <span>表单变体</span>
        <ElSegmented v-model="variant" :options="variantOptions" />
      </div>
      <Form :form="form" layout="vertical" :inset="variant === 'inset'" :bordered="variant !== 'borderless'">
        <SchemaField :schema="schema" />
      </Form>
    </div>
  </OptionsProvider>
</template>

<script setup lang="ts">
import { Form, arrayComponents, fieldComponents, voidComponents } from '@formvk/element-plus'
import { createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/vue'
import { ElSegmented } from 'element-plus'
import { ref } from 'vue'

type Variant = 'default' | 'inset' | 'borderless'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

const variantOptions: { label: string; value: Variant }[] = [
  { label: 'default', value: 'default' },
  { label: 'inset', value: 'inset' },
  { label: 'borderless', value: 'borderless' },
]

const schema = createSchema({
  input: f.Input({ title: 'Input', required: true }),
  number: f.InputNumber({
    title: 'InputNumber',
    required: true,
    componentProps: { style: { width: '100%' } },
  }),
  select: f.Select({
    title: 'Select',
    required: true,
    enum: [
      { label: '演示选项', value: 'demo' },
      { label: '其他选项', value: 'other' },
    ],
  }),
  date: f.DatePicker({ title: 'DatePicker', required: true }),
  password: f.Password({ title: 'Password' }),
})

const form = createForm()
const variant = ref<Variant>('default')
const stackStyle = { display: 'grid', gap: '12px' }
const controlStyle = { display: 'flex', alignItems: 'center', gap: '8px' }
</script>
