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

const options = [
  { label: '选项一', value: 1 },
  { label: '选项二', value: 2 },
  { label: '选项三', value: 3 },
]

const treeData = [
  { label: '节点一', value: 1, children: [{ label: '子节点一', value: 11 }] },
  { label: '节点二', value: 2 },
]

const schema = createSchema({
  insetInput: f.Input({
    title: 'Input（inset）',
    decoratorProps: { inset: true },
  }),
  insetTextarea: f.TextArea({
    title: 'Textarea（inset）',
    componentProps: { rows: 2 },
    decoratorProps: { inset: true },
  }),
  insetSelect: f.Select({
    title: 'Select（inset）',
    enum: options,
    decoratorProps: { inset: true },
  }),
  insetNumber: f.InputNumber({
    title: 'InputNumber（inset）',
    componentProps: { min: 0, max: 100 },
    decoratorProps: { inset: true },
  }),
  insetDate: f.DatePicker({
    title: 'DatePicker（inset）',
    decoratorProps: { inset: true },
  }),
  insetTime: f.TimePicker({
    title: 'TimePicker（inset）',
    decoratorProps: { inset: true },
  }),
  insetCascader: f.Cascader({
    title: 'Cascader（inset）',
    enum: options,
    decoratorProps: { inset: true },
  }),
  insetTreeSelect: f.TreeSelect({
    title: 'TreeSelect（inset）',
    enum: treeData,
    decoratorProps: { inset: true },
  }),

  noBorderInput: f.Input({
    title: 'Input（bordered=false）',
    decoratorProps: { bordered: false },
  }),
  noBorderTextarea: f.TextArea({
    title: 'Textarea（bordered=false）',
    componentProps: { rows: 2 },
    decoratorProps: { bordered: false },
  }),
  noBorderSelect: f.Select({
    title: 'Select（bordered=false）',
    enum: options,
    decoratorProps: { bordered: false },
  }),
  noBorderNumber: f.InputNumber({
    title: 'InputNumber（bordered=false）',
    componentProps: { min: 0, max: 100 },
    decoratorProps: { bordered: false },
  }),
})

const form = createForm()
</script>
