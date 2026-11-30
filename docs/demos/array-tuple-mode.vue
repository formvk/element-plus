<script setup lang="ts">
import { Form, arrayComponents, fieldComponents, voidComponents } from '@formvk/element-plus'
import { createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/vue'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

const tuple = () => [f.Object({ name: f.Input({ title: '姓名' }) }), f.Object({ email: f.Input({ title: '邮箱' }) })]

const createUsersSchema = (itemSchemaMode?: 'first' | 'loop') =>
  createSchema({
    users: f.ArrayCards(tuple(), {
      componentProps: itemSchemaMode ? { itemSchemaMode } : undefined,
    }),
  })

const firstSchema = createUsersSchema()
const loopSchema = createUsersSchema('loop')

/** 4 条数据、2 个元素的元组，索引 2 起越界 */
const createValues = () => ({
  users: [{ name: 'Alice' }, { email: 'bob@example.com' }, { name: 'Carol' }, { email: 'dave@example.com' }],
})

const firstForm = createForm({ values: createValues() })
const loopForm = createForm({ values: createValues() })
</script>

<template>
  <OptionsProvider>
    <div>
      <div class="tuple-mode-title">first（默认）：越界项复用第一个 schema</div>
      <Form :form="firstForm">
        <SchemaField :schema="firstSchema" />
      </Form>
      <div class="tuple-mode-title" style="margin-top: 24px">loop：越界项按索引循环，姓名 / 邮箱交替</div>
      <Form :form="loopForm">
        <SchemaField :schema="loopSchema" />
      </Form>
    </div>
  </OptionsProvider>
</template>

<style scoped>
.tuple-mode-title {
  margin-bottom: 12px;
  font-weight: 600;
}
</style>
