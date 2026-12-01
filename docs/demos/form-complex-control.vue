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

const schema = createSchema({
  username: f.Input({
    title: '用户名',
    required: true,
    decoratorProps: { extra: '一个 FormItem 内组合多个控件时可使用 f.Object 分组' },
  }),
  address: f.Object(
    {
      province: f.Select({
        title: '省份',
        required: true,
        enum: [
          { label: '浙江', value: 'zhejiang' },
          { label: '江苏', value: 'jiangsu' },
        ],
      }),
      street: f.Input({ title: '街道', required: true }),
    },
    { title: '地址' }
  ),
  birthday: f.Object(
    {
      year: f.Input({ title: '年', required: true }),
      month: f.Input({ title: '月', required: true }),
    },
    { title: '生日' }
  ),
})

const form = createForm()
</script>
