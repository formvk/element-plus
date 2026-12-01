<template>
  <OptionsProvider>
    <div :style="stackStyle">
      <Form :form="form" :label-width="120">
        <SchemaField :schema="schema" />
        <FormButtonGroup.FormItem>
          <Submit @submit="handleSubmit">Create</Submit>
          <Reset>Cancel</Reset>
        </FormButtonGroup.FormItem>
      </Form>
      <div v-if="result" :style="{ color: successColor }">{{ result }}</div>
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
  name: f.Input({ title: 'Activity name' }),
  region: f.Select({
    title: 'Activity zone',
    enum: [
      { label: 'Zone one', value: 'shanghai' },
      { label: 'Zone two', value: 'beijing' },
    ],
    componentProps: { placeholder: 'please select your zone' },
  }),
  date: f.DatePicker({
    title: 'Activity date',
    componentProps: { type: 'date', placeholder: 'Pick a date', style: { width: '100%' } },
  }),
  time: f.TimePicker({
    title: 'Activity time',
    componentProps: { placeholder: 'Pick a time', style: { width: '100%' } },
  }),
  delivery: f.Switch({ title: 'Instant delivery' }),
  type: f.CheckboxGroup({
    title: 'Activity type',
    enum: [
      { label: 'Online activities', value: 'Online activities' },
      { label: 'Promotion activities', value: 'Promotion activities' },
      { label: 'Offline activities', value: 'Offline activities' },
      { label: 'Simple brand exposure', value: 'Simple brand exposure' },
    ],
  }),
  resource: f.RadioGroup({
    title: 'Resources',
    enum: [
      { label: 'Sponsorship', value: 'Sponsorship' },
      { label: 'Venue', value: 'Venue' },
    ],
  }),
  desc: f.TextArea({ title: 'Activity form' }),
})

const form = createForm({
  values: {
    name: '',
    region: '',
    date: '',
    time: '',
    delivery: false,
    type: [],
    resource: '',
    desc: '',
  },
})
const result = ref('')
const stackStyle = { display: 'grid', gap: '12px' }
const successColor = 'var(--vp-c-green-1, #389e0d)'

const handleSubmit = (values: any) => {
  result.value = `提交成功：${JSON.stringify(values)}`
}
</script>
