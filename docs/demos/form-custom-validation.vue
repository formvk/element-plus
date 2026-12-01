<template>
  <OptionsProvider>
    <div :style="stackStyle">
      <Form :form="form" :label-width="120">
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
import { CircleCheck, CircleClose } from '@element-plus/icons-vue'
import {
  Form,
  FormButtonGroup,
  Reset,
  Submit,
  arrayComponents,
  fieldComponents,
  voidComponents,
} from '@formvk/element-plus'
import { createForm, createSchema, createSchemaOptions, SchemaField, useField } from '@formvk/vue'
import { ElIcon } from 'element-plus'
import { defineComponent, h, markRaw, ref } from 'vue'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

// 等价于 Element Plus 的 status-icon：根据字段校验状态在输入框后缀展示图标
const StatusSuffix = markRaw(
  defineComponent({
    name: 'StatusSuffix',
    setup() {
      const field = useField()
      return () => {
        const current = field.value as any
        if (current?.validateStatus === 'error') {
          return h(ElIcon, { style: { color: 'var(--el-color-danger)' } }, () => h(CircleClose))
        }
        if (current?.modified && !current?.validating && current?.value) {
          return h(ElIcon, { style: { color: 'var(--el-color-success)' } }, () => h(CircleCheck))
        }
        return null
      }
    },
  })
)

const schema = createSchema({
  pass: f.Input({
    title: 'Password',
    content: { suffix: StatusSuffix },
    componentProps: { type: 'password', autocomplete: 'off' },
    validator(value: any) {
      if (!value) return 'Please input the password'
    },
  }),
  checkPass: f.Input({
    title: 'Confirm',
    content: { suffix: StatusSuffix },
    componentProps: { type: 'password', autocomplete: 'off' },
    validator(value: any, _rule: any, ctx: any) {
      if (!value) return 'Please input the password again'
      if (value !== ctx.form.values.pass) return "Two inputs don't match!"
    },
  }),
  age: f.Input({
    title: 'Age',
    content: { suffix: StatusSuffix },
    validator: async (value: any) => {
      if (!value) return 'Please input the age'
      await new Promise(resolve => setTimeout(resolve, 500))
      const age = Number(value)
      if (!Number.isInteger(age)) return 'Please input digits'
      if (age < 18) return 'Age must be greater than 18'
    },
  }),
})

const form = createForm({ values: { pass: '', checkPass: '', age: '' } })
const result = ref('')
const success = ref(false)
const stackStyle = { display: 'grid', gap: '12px' }
const successColor = 'var(--vp-c-green-1, #389e0d)'
const errorColor = 'var(--vp-c-red-1, #cf1322)'

const handleSubmit = () => {
  success.value = true
  result.value = '提交成功'
}

const handleSubmitFailed = () => {
  success.value = false
  result.value = '校验失败，请检查输入'
}
</script>
