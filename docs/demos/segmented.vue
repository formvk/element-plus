<template>
  <OptionsProvider>
    <Form :form="form" layout="vertical">
      <SchemaField :schema="schema" />
    </Form>
  </OptionsProvider>
</template>

<script setup lang="ts">
import { Form, arrayComponents, fieldComponents, voidComponents } from '@formvk/element-plus'
import { createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/vue'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

const periodEnum = [
  { label: '日', value: 'day' },
  { label: '周', value: 'week' },
  { label: '月', value: 'month' },
]

const schema = createSchema({
  basic: f.Segmented({ title: '基础用法', enum: periodEnum }),
  block: f.Segmented({
    title: '撑满宽度',
    componentProps: { block: true },
    enum: periodEnum,
  }),
  disabled: f.Segmented({ title: '禁用', disabled: true, enum: periodEnum }),
  readPretty: f.Segmented({ title: '阅读态', readPretty: true, enum: periodEnum }),
})

const form = createForm({
  values: {
    basic: 'week',
    block: 'day',
    disabled: 'day',
    readPretty: 'month',
  },
})
</script>
