<template>
  <OptionsProvider>
    <div :style="stackStyle">
      <Form :form="form" layout="vertical" @auto-submit="handleAutoSubmit">
        <SchemaField :schema="schema" />
        <Submit>提交</Submit>
      </Form>
      <pre v-if="result" :style="preStyle">{{ result }}</pre>
    </div>
  </OptionsProvider>
</template>

<script setup lang="ts">
import { Form, Submit, arrayComponents, fieldComponents, voidComponents } from '@formvk/element-plus'
import { connect, createForm, createSchema, createSchemaOptions, mapProps, SchemaField } from '@formvk/vue'
import { ElDatePicker } from 'element-plus'
import { ref } from 'vue'

// 表单里存时间戳，控件需要 Date：相当于 antd 的 getValueProps + normalize
const TimestampDatePicker = connect(
  ElDatePicker,
  mapProps((props: any) => ({
    ...props,
    modelValue: props.modelValue ? new Date(Number(props.modelValue)) : undefined,
    'onUpdate:modelValue': (value: Date | null) => {
      props['onUpdate:modelValue']?.(value ? value.getTime() : undefined)
    },
  }))
)

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: { ...fieldComponents, TimestampDatePicker },
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

const schema = createSchema({
  date: f.TimestampDatePicker({ title: '日期（时间戳）', required: true }),
})

const form = createForm({
  values: { date: new Date('2024-01-01').getTime() },
})
const result = ref('')
const stackStyle = { display: 'grid', gap: '12px' }
const preStyle = {
  margin: 0,
  padding: '12px',
  borderRadius: '6px',
  background: 'var(--vp-c-bg-soft, #f5f5f5)',
  fontSize: '12px',
}

const handleAutoSubmit = (values: any) => {
  result.value = JSON.stringify(values)
}
</script>
