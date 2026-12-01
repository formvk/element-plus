<template>
  <OptionsProvider>
    <div :style="stackStyle">
      <Form :form="form" layout="inline">
        <SchemaField :schema="schema" />
        <FormButtonGroup>
          <Submit @submit="handleSubmit">Query</Submit>
        </FormButtonGroup>
      </Form>
      <div v-if="result">{{ result }}</div>
    </div>
  </OptionsProvider>
</template>

<script setup lang="ts">
import { Form, FormButtonGroup, Submit, arrayComponents, fieldComponents, voidComponents } from '@formvk/element-plus'
import { createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/vue'
import { ref } from 'vue'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

const schema = createSchema({
  user: f.Input({
    title: 'Approved by',
    componentProps: { placeholder: 'Approved by', clearable: true, style: { width: '210px' } },
  }),
  region: f.Select({
    title: 'Activity zone',
    enum: [
      { label: 'Zone one', value: 'shanghai' },
      { label: 'Zone two', value: 'beijing' },
    ],
    componentProps: { placeholder: 'Activity zone', clearable: true, style: { width: '210px' } },
  }),
  date: f.DatePicker({
    title: 'Activity time',
    componentProps: { type: 'date', placeholder: 'Pick a date', clearable: true, style: { width: '210px' } },
  }),
})

const form = createForm({ values: { user: '', region: '', date: '' } })
const result = ref('')
const stackStyle = { display: 'grid', gap: '12px' }

const handleSubmit = (values: any) => {
  result.value = `查询参数：${JSON.stringify(values)}`
}
</script>
