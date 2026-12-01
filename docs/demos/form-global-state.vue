<template>
  <OptionsProvider>
    <div :style="stackStyle">
      <Form :form="form" layout="inline">
        <SchemaField :schema="schema" />
        <ValuesSync :on-change="handleValuesChange" />
      </Form>
      <pre :style="preStyle">{{ JSON.stringify(values, null, 2) }}</pre>
    </div>
  </OptionsProvider>
</template>

<script setup lang="ts">
import { onFormValuesChange } from '@formvk/core'
import { Form, arrayComponents, fieldComponents, voidComponents } from '@formvk/element-plus'
import { createForm, createSchema, createSchemaOptions, SchemaField, useFormEffects } from '@formvk/vue'
import { defineComponent } from 'vue'
import type { PropType } from 'vue'
import { ref } from 'vue'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

const schema = createSchema({
  username: f.Input({ title: '用户名', required: true }),
  profile: f.Object({
    email: f.Input({ title: '邮箱', format: 'email' }),
  }),
})

// 把表单值同步到上层组件的 state
const ValuesSync = defineComponent({
  name: 'ValuesSync',
  props: {
    onChange: Function as PropType<(values: Record<string, any>) => void>,
  },
  setup(props) {
    useFormEffects(form => {
      onFormValuesChange(() => props.onChange?.(form.values))
    })
    return () => null
  },
})

const form = createForm({
  values: {
    username: 'Element Plus',
    profile: { email: 'element@example.com' },
  },
})
const values = ref<Record<string, any>>({ ...form.values })
const stackStyle = { display: 'grid', gap: '12px' }
const preStyle = {
  margin: 0,
  padding: '12px',
  borderRadius: '6px',
  background: 'var(--vp-c-bg-soft, #f5f5f5)',
  fontSize: '12px',
}

const handleValuesChange = (next: Record<string, any>) => {
  values.value = next
}
</script>
