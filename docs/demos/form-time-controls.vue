<template>
  <OptionsProvider>
    <div :style="stackStyle">
      <Form :form="form" :label-col="8" :wrapper-col="12" @auto-submit="handleAutoSubmit">
        <SchemaField :schema="schema" />
        <Submit>提交</Submit>
      </Form>
      <pre v-if="result" :style="preStyle">{{ result }}</pre>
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

const rangeValidator = (value: unknown) => {
  if (!Array.isArray(value) || value.length !== 2) return '请选择完整的时间范围'
}

const schema = createSchema({
  date: f.DatePicker({ title: 'DatePicker', required: true }),
  datetime: f.DatePicker({
    title: 'DatePicker[showTime]',
    required: true,
    componentProps: { showTime: true },
  }),
  month: f.DatePicker({ title: 'MonthPicker', required: true, componentProps: { type: 'month' } }),
  range: f.DateRangePicker({ title: 'RangePicker', validator: rangeValidator }),
  rangeTime: f.TimeRangePicker({ title: 'RangePicker[showTime]', validator: rangeValidator }),
  time: f.TimePicker({ title: 'TimePicker', required: true }),
})

const form = createForm()
const result = ref('')
const stackStyle = { display: 'grid', gap: '12px' }
const preStyle = {
  margin: 0,
  padding: '12px',
  borderRadius: '6px',
  background: 'var(--vp-c-bg-soft, #f5f5f5)',
  fontSize: '12px',
  whiteSpace: 'pre-wrap',
}

const handleAutoSubmit = (values: any) => {
  result.value = JSON.stringify(values)
}
</script>
