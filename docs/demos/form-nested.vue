<template>
  <OptionsProvider>
    <div :style="stackStyle">
      <Form :form="form" layout="vertical">
        <SchemaField :schema="schema" />
      </Form>
      <ElSpace wrap>
        <ElButton @click="setEmail">setValuesIn('profile.contact.email')</ElButton>
        <ElButton @click="setSkill">setValuesIn('skills.1')</ElButton>
        <ElButton @click="readProfile">getValuesIn('profile')</ElButton>
        <ElButton @click="validateSkills">validate('skills.*')</ElButton>
        <ElButton @click="readValues">读取 values</ElButton>
      </ElSpace>
      <pre v-if="output" :style="preStyle">{{ output }}</pre>
    </div>
  </OptionsProvider>
</template>

<script setup lang="ts">
import { Form, arrayComponents, fieldComponents, voidComponents } from '@formvk/element-plus'
import { createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/vue'
import { ElButton, ElSpace } from 'element-plus'
import { ref } from 'vue'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

const schema = createSchema({
  profile: f.Object({
    name: f.Input({ title: '姓名' }),
    contact: f.Object({
      email: f.Input({ title: '邮箱' }),
    }),
  }),
  skills: f.ArrayItems(f.Input({ title: '技能' }), {
    properties: {
      add: f.Addition({ title: '新增技能' }),
    },
  }),
})

const form = createForm({
  values: {
    profile: { name: 'Alice', contact: { email: 'alice@example.com' } },
    skills: ['Vue'],
  },
})
const output = ref('')
const stackStyle = { display: 'grid', gap: '12px' }
const preStyle = {
  margin: 0,
  padding: '12px',
  borderRadius: '6px',
  background: 'var(--vp-c-bg-soft, #f5f5f5)',
  fontSize: '12px',
  whiteSpace: 'pre-wrap',
}

const setEmail = () => {
  form.setValuesIn('profile.contact.email', 'bob@example.com')
}

const setSkill = () => {
  form.setValuesIn('skills.1', 'TypeScript')
}

const readProfile = () => {
  output.value = JSON.stringify(form.getValuesIn('profile'), null, 2)
}

const validateSkills = () => {
  form
    .validate('skills.*')
    .then(() => {
      output.value = 'skills 校验通过'
    })
    .catch(() => {
      output.value = 'skills 校验失败'
    })
}

const readValues = () => {
  output.value = JSON.stringify(form.values, null, 2)
}
</script>
