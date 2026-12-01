<template>
  <OptionsProvider>
    <div :style="stackStyle">
      <Form :form="form" :label-width="140">
        <SchemaField :schema="schema" />
        <FormButtonGroup.FormItem>
          <Submit @submit="handleSubmit" @submit-failed="handleSubmitFailed">Create</Submit>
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
  name: f.Input({
    title: 'Activity name',
    required: true,
    validator(value: any) {
      if (value && (String(value).length < 3 || String(value).length > 5)) return 'Length should be 3 to 5'
    },
  }),
  region: f.Select({
    title: 'Activity zone',
    required: true,
    enum: [
      { label: 'Zone one', value: 'shanghai' },
      { label: 'Zone two', value: 'beijing' },
    ],
    componentProps: { placeholder: 'Activity zone' },
  }),
  count: f.Select({
    title: 'Activity count',
    required: true,
    enum: [
      { label: '1', value: '1' },
      { label: '2', value: '2' },
      { label: '3', value: '3' },
    ],
    componentProps: { placeholder: 'Activity count' },
  }),
  date1: f.DatePicker({
    title: 'Activity date',
    required: true,
    componentProps: { type: 'date', placeholder: 'Pick a date', style: { width: '100%' } },
  }),
  date2: f.TimePicker({
    title: 'Activity time',
    required: true,
    componentProps: { placeholder: 'Pick a time', style: { width: '100%' } },
  }),
  delivery: f.Switch({ title: 'Instant delivery' }),
  location: f.RadioGroup({
    title: 'Activity location',
    required: true,
    enum: [
      { label: 'Home', value: 'Home' },
      { label: 'Company', value: 'Company' },
      { label: 'School', value: 'School' },
    ],
  }),
  type: f.CheckboxGroup({
    title: 'Activity type',
    required: true,
    enum: [
      { label: 'Online activities', value: 'Online activities' },
      { label: 'Promotion activities', value: 'Promotion activities' },
      { label: 'Offline activities', value: 'Offline activities' },
      { label: 'Simple brand exposure', value: 'Simple brand exposure' },
    ],
  }),
  resource: f.RadioGroup({
    title: 'Resources',
    required: true,
    enum: [
      { label: 'Sponsorship', value: 'Sponsorship' },
      { label: 'Venue', value: 'Venue' },
    ],
  }),
  desc: f.TextArea({ title: 'Activity form', required: true }),
})

const form = createForm({
  values: {
    name: 'Hello',
    region: '',
    count: '',
    date1: '',
    date2: '',
    delivery: false,
    location: '',
    type: [],
    resource: '',
    desc: '',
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
