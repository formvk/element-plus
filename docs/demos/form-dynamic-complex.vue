<template>
  <OptionsProvider>
    <Form :form="form" layout="vertical">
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
  projects: f.ArrayCards(
    f.Object({
      index: f.Index(),
      name: f.Input({ title: '项目名', required: true }),
      members: f.ArrayItems(
        f.Object({
          name: f.Input({ title: '成员', required: true }),
          remove: f.Remove({ componentProps: { title: '移除' } }),
        }),
        {
          properties: {
            add: f.Addition({ title: '添加成员' }),
          },
        }
      ),
      remove: f.Remove({ componentProps: { title: '删除项目' } }),
    }),
    {
      properties: {
        add: f.Addition({ title: '新增项目' }),
      },
    }
  ),
})

const form = createForm({
  values: {
    projects: [{ name: '表单引擎', members: [{ name: 'Alice' }, { name: 'Bob' }] }],
  },
})
</script>
