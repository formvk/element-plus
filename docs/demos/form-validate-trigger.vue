<template>
  <OptionsProvider>
    <div :style="stackStyle">
      <div :style="{ color: 'var(--vp-c-text-2, #666)' }">
        两个输入框使用同一条校验规则，触发时机不同：上方失焦后校验，下方每次输入即校验。
      </div>
      <Form :form="form" layout="vertical">
        <SchemaField :schema="schema" />
      </Form>
    </div>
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

const limitValidator = (value: string) => {
  if (value && value.length > 3) return '最多输入 3 个字符'
}

const schema = createSchema({
  blur: f.Input({
    title: '失焦校验（onBlur）',
    validator: {
      triggerType: 'onBlur',
      validator: limitValidator,
    },
  }),
  input: f.Input({
    title: '输入即校验（onInput）',
    validator: limitValidator,
  }),
})

const form = createForm()
const stackStyle = { display: 'grid', gap: '12px' }
</script>
