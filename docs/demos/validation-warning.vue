<template>
  <OptionsProvider>
    <div :style="stackStyle">
      <Form :form="form" layout="vertical" @auto-submit="handleAutoSubmit">
        <SchemaField :schema="schema" />
        <Submit>提交</Submit>
      </Form>
      <div v-if="result" :style="{ color: successColor }">{{ result }}</div>
    </div>
  </OptionsProvider>
</template>

<script setup lang="ts">
import { Form, Submit, arrayComponents, fieldComponents, voidComponents } from '@formvk/element-plus'
import { createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/vue'
import { ref } from 'vue'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

const schema = createSchema({
  username: f.Input({
    title: '用户名',
    required: true,
    validator: {
      triggerType: 'onBlur',
      async validator(value: string) {
        if (!value || value !== 'admin') return
        await delay(300)
        return '用户名已被占用'
      },
    },
  }),
  age: f.InputNumber({
    title: '年龄',
    validator(value: number) {
      if (value != null && value < 18) {
        // warning 只展示告警，不阻塞提交
        return { type: 'warning', message: '未成年需要监护人确认' }
      }
    },
  }),
})

const form = createForm()
const result = ref('')
const stackStyle = { display: 'grid', gap: '12px' }
const successColor = 'var(--vp-c-green-1, #389e0d)'

const handleAutoSubmit = (values: any) => {
  result.value = `提交成功：${JSON.stringify(values)}`
}
</script>
