<template>
  <OptionsProvider>
    <div :style="stackStyle">
      <ElButton :style="{ justifySelf: 'start' }" @click="scrollToBio">滚动到个人简介</ElButton>
      <div :style="scrollStyle">
        <Form :form="form" :label-col="6" :wrapper-col="14" @auto-submit-failed="handleSubmitFailed">
          <SchemaField :schema="schema" />
          <Submit>提交</Submit>
        </Form>
      </div>
    </div>
  </OptionsProvider>
</template>

<script setup lang="ts">
import { isField } from '@formvk/core'
import { Form, Submit, arrayComponents, fieldComponents, voidComponents } from '@formvk/element-plus'
import { createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/vue'
import { ElButton } from 'element-plus'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

const fieldIds: Record<string, string> = {
  username: 'scroll-to-username',
  bio: 'scroll-to-bio',
}

const schema = createSchema({
  username: f.Input({
    title: '用户名',
    required: true,
    componentProps: { id: fieldIds.username },
  }),
  occupation: f.Select({
    title: '职业',
    enum: [
      { label: '设计师', value: 'designer' },
      { label: '开发者', value: 'developer' },
      { label: '产品经理', value: 'product-manager' },
    ],
  }),
  motto: f.TextArea({ title: '座右铭', componentProps: { rows: 3 } }),
  bio: f.TextArea({
    title: '个人简介',
    required: true,
    componentProps: { id: fieldIds.bio, rows: 5 },
  }),
})

const form = createForm()
const stackStyle = { display: 'grid', gap: '12px' }
const scrollStyle = { maxHeight: '320px', overflow: 'auto', paddingRight: '8px' }

const scrollTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
}

const scrollToBio = () => {
  scrollTo(fieldIds.bio)
}

const scrollToFirstError = () => {
  let first = ''
  form.query('*').forEach(field => {
    if (!first && isField(field) && field.selfErrors.length) {
      first = field.address.toString()
    }
  })
  if (first && fieldIds[first]) scrollTo(fieldIds[first])
}

const handleSubmitFailed = () => {
  requestAnimationFrame(scrollToFirstError)
}
</script>
