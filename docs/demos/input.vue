<template>
  <OptionsProvider>
    <div :style="stackStyle">
      <Form :form="form" layout="vertical">
        <SchemaField :schema="schema" />
      </Form>
      <div>
        <div :style="sectionTitleStyle">阅读态（readPretty）</div>
        <Form :form="readPrettyForm" layout="vertical" preview-text-placeholder="—">
          <SchemaField :schema="schema" />
        </Form>
      </div>
    </div>
  </OptionsProvider>
</template>

<script setup lang="ts">
import { Form, arrayComponents, fieldComponents, voidComponents } from '@formvk/element-plus'
import { createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/vue'
import { onMounted } from 'vue'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

const schema = createSchema({
  basic: f.Input({ title: '基础用法', componentProps: { placeholder: '请输入内容' } }),
  clearable: f.Input({
    title: '可清空',
    componentProps: { clearable: true, placeholder: '请输入内容' },
  }),
  disabled: f.Input({ title: '禁用', componentProps: { disabled: true } }),
  readonly: f.Input({ title: '只读', componentProps: { readonly: true } }),
  password: f.Input({
    title: '密码框',
    componentProps: { type: 'password', showPassword: true, placeholder: '请输入密码' },
  }),
  large: f.Input({ title: '大尺寸', componentProps: { size: 'large' } }),
  small: f.Input({ title: '小尺寸', componentProps: { size: 'small' } }),
  email: f.Input({
    title: '校验',
    required: true,
    componentProps: { placeholder: 'name@example.com' },
    validator(value: any) {
      if (value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return '邮箱格式不正确'
    },
  }),
})

const createInitialValues = () => ({
  basic: 'hello',
  clearable: 'formvk',
  disabled: '禁用态固定内容',
  readonly: '只读态固定内容',
  password: 'Formvk@2026',
  large: '大尺寸输入框',
  small: '小尺寸输入框',
  email: 'formvk',
})

const form = createForm({ values: createInitialValues() })
const readPrettyForm = createForm({ pattern: 'readPretty', values: createInitialValues() })
const stackStyle = { display: 'grid', gap: '16px' }
const sectionTitleStyle = { marginBottom: '12px', fontWeight: '600' }

// 初始值不合法，挂载后触发一次校验以展示错误反馈
onMounted(() => {
  form.validate().catch(() => undefined)
})
</script>
