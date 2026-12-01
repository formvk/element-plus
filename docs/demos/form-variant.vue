<template>
  <OptionsProvider>
    <Form :form="form" layout="vertical" :inset="variant === 'inset'" :bordered="variant !== 'borderless'">
      <SchemaField :schema="schema" />
    </Form>
  </OptionsProvider>
</template>

<script setup lang="ts">
import { Form, arrayComponents, fieldComponents, voidComponents } from '@formvk/element-plus'
import { createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/vue'
import { computed } from 'vue'

type Variant = 'default' | 'inset' | 'borderless'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

const schema = createSchema({
  variant: f.Segmented({
    title: '表单变体',
    enum: [
      { label: 'default', value: 'default' },
      { label: 'inset', value: 'inset' },
      { label: 'borderless', value: 'borderless' },
    ],
  }),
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

const form = createForm({ values: { variant: 'default' } })
const variant = computed(() => form.getValuesIn('variant') as Variant)
</script>
