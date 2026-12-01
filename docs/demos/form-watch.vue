<template>
  <OptionsProvider>
    <div :style="stackStyle">
      <Form :form="form" layout="vertical">
        <SchemaField :schema="schema" />
      </Form>
      <pre :style="preStyle">{{ `Name Value: ${name ?? ''}\nCustom Value: name: ${name ?? ''}` }}</pre>
    </div>
  </OptionsProvider>
</template>

<script setup lang="ts">
import { Form, arrayComponents, fieldComponents, voidComponents } from '@formvk/element-plus'
import { createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/vue'
import { computed } from 'vue'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

const schema = createSchema({
  name: f.Input({ title: '姓名（监听）' }),
  age: f.InputNumber({ title: '年龄（不监听）' }),
})

const form = createForm()
// 表单值基于 @formvk/reactive，在 computed / 模板中读取会自动建立响应式依赖，
// 等价于 antd 的 Form.useWatch：只有读取过的 name 变化才会触发更新
const name = computed(() => form.getValuesIn('name') as string | undefined)
const stackStyle = { display: 'grid', gap: '12px' }
const preStyle = {
  margin: 0,
  padding: '12px',
  borderRadius: '6px',
  background: 'var(--vp-c-bg-soft, #f5f5f5)',
  fontSize: '12px',
  whiteSpace: 'pre-wrap',
}
</script>
