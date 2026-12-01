<template>
  <OptionsProvider>
    <Form :form="form">
      <SchemaField :schema="schema" />
    </Form>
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

const schema = createSchema({
  name: f.Input({ title: '跟随 Form 的 horizontal' }),
  email: f.Input({ title: '单独 vertical', decoratorProps: { layout: 'vertical' } }),
  company: f.Input({ title: '单独 inline', decoratorProps: { layout: 'inline' } }),
  remark: f.Input({ title: '再来一个 vertical', decoratorProps: { layout: 'vertical' } }),
})

const form = createForm()
</script>
