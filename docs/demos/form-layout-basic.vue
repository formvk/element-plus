<template>
  <OptionsProvider>
    <Form :form="form" :layout="layout">
      <SchemaField :schema="schema" />
    </Form>
  </OptionsProvider>
</template>

<script setup lang="ts">
import { Form, arrayComponents, fieldComponents, voidComponents } from '@formvk/element-plus'
import { createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/vue'
import { computed } from 'vue'

type Layout = 'horizontal' | 'vertical' | 'inline'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

const schema = createSchema({
  layout: f.Segmented({
    title: 'layout',
    enum: [
      { label: 'horizontal', value: 'horizontal' },
      { label: 'vertical', value: 'vertical' },
      { label: 'inline', value: 'inline' },
    ],
  }),
  username: f.Input({ title: '用户名', required: true }),
  role: f.Select({
    title: '角色',
    enum: [
      { label: '管理员', value: 'admin' },
      { label: '访客', value: 'guest' },
    ],
  }),
  remark: f.Input({ title: '备注' }),
})

const form = createForm({ values: { layout: 'horizontal' } })
// 布局直接由表单值派生，不需要额外的 ref 状态
const layout = computed(() => form.getValuesIn('layout') as Layout)
</script>
