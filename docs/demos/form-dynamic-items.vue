<template>
  <OptionsProvider>
    <div :style="stackStyle">
      <Form :form="form" :label-width="100">
        <SchemaField :schema="schema" />
        <FormButtonGroup.FormItem>
          <Submit @submit="handleSubmit" @submit-failed="handleSubmitFailed">Submit</Submit>
          <Reset>Reset</Reset>
        </FormButtonGroup.FormItem>
      </Form>
      <div v-if="result" :style="{ color: success ? successColor : errorColor }">{{ result }}</div>
    </div>
  </OptionsProvider>
</template>

<script setup lang="ts">
import {
  Form,
  FormButtonGroup,
  Reset,
  Submit,
  arrayComponents,
  fieldComponents,
  voidComponents,
} from '@formvk/element-plus'
import { createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/vue'
import { ref } from 'vue'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

const schema = createSchema({
  email: f.Input({ title: 'Email', required: true, format: 'email' }),
  domains: f.ArrayItems(
    f.Object({
      value: f.Input({ title: 'Domain', required: true }),
      remove: f.Remove({ title: 'Delete', componentProps: { title: 'Delete' } }),
    }),
    {
      properties: {
        add: f.Addition({ title: 'New domain' }),
      },
    }
  ),
})

const form = createForm({
  values: {
    email: '',
    domains: [{ value: '' }],
  },
})
const result = ref('')
const success = ref(false)
const stackStyle = { display: 'grid', gap: '12px' }
const successColor = 'var(--vp-c-green-1, #389e0d)'
const errorColor = 'var(--vp-c-red-1, #cf1322)'

const handleSubmit = (values: any) => {
  success.value = true
  result.value = `提交成功：${JSON.stringify(values)}`
}

const handleSubmitFailed = (feedbacks: any[]) => {
  success.value = false
  result.value = `校验失败：${feedbacks.length} 个字段未通过`
}
</script>
