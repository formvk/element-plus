<template>
  <OptionsProvider>
    <div :style="stackStyle">
      <Form :form="form" layout="vertical" @auto-submit="handleAutoSubmit">
        <SchemaField :schema="schema" />
        <Submit :style="{ width: '100%' }">登录</Submit>
      </Form>
      <div :style="tipStyle">还没有账号？<a>立即注册</a></div>
      <div v-if="result" :style="{ color: successColor }">{{ result }}</div>
    </div>
  </OptionsProvider>
</template>

<script setup lang="ts">
import { Form, Submit, arrayComponents, fieldComponents, voidComponents } from '@formvk/element-plus'
import { createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/vue'
import { ref } from 'vue'
import type { CSSProperties } from 'vue'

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
    componentProps: { placeholder: '用户名' },
  }),
  password: f.Password({
    title: '密码',
    required: true,
    componentProps: { placeholder: '密码', checkStrength: false },
  }),
  remember: f.Checkbox({
    title: ' ',
    componentProps: { label: '记住我' },
  }),
})

const form = createForm({ values: { remember: true } })
const result = ref('')
const stackStyle = { display: 'grid', gap: '12px', maxWidth: '360px' }
const tipStyle: CSSProperties = { textAlign: 'center', color: 'var(--vp-c-text-2, #666)' }
const successColor = 'var(--vp-c-green-1, #389e0d)'

const handleAutoSubmit = (values: any) => {
  result.value = JSON.stringify(values)
}
</script>
