<template>
  <OptionsProvider>
    <div :style="stackStyle">
      <Form :form="form" layout="vertical" @auto-submit="handleAutoSubmit">
        <SchemaField :schema="schema" />
        <ElSpace>
          <ValidateSubmit />
          <Reset>重置</Reset>
        </ElSpace>
      </Form>
      <div v-if="result" :style="{ color: successColor }">{{ result }}</div>
    </div>
  </OptionsProvider>
</template>

<script setup lang="ts">
import { onFormValuesChange } from '@formvk/core'
import { Form, Reset, Submit, arrayComponents, fieldComponents, voidComponents } from '@formvk/element-plus'
import { createForm, createSchema, createSchemaOptions, SchemaField, useFormEffects } from '@formvk/vue'
import { ElSpace } from 'element-plus'
import { defineComponent, h, ref } from 'vue'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

const schema = createSchema({
  name: f.Input({ title: '姓名', required: true }),
  age: f.InputNumber({ title: '年龄', required: true }),
})

// 放在 Form 内部才能通过上下文拿到表单实例
const ValidateSubmit = defineComponent({
  name: 'ValidateSubmit',
  setup() {
    const submittable = ref(false)
    useFormEffects(form => {
      onFormValuesChange(() => {
        form
          .validate()
          .then(() => {
            submittable.value = true
          })
          .catch(() => {
            submittable.value = false
          })
      })
    })
    return () => h(Submit, { disabled: !submittable.value }, () => '提交')
  },
})

const form = createForm()
const result = ref('')
const stackStyle = { display: 'grid', gap: '12px' }
const successColor = 'var(--vp-c-green-1, #389e0d)'

const handleAutoSubmit = () => {
  result.value = '提交成功'
}
</script>
