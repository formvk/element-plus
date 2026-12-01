<template>
  <OptionsProvider>
    <div :style="stackStyle">
      <ElCheckbox v-model="disabled">表单禁用</ElCheckbox>
      <Form :form="form" layout="vertical">
        <SchemaField :schema="schema" />
      </Form>
    </div>
  </OptionsProvider>
</template>

<script setup lang="ts">
import { Form, arrayComponents, fieldComponents, voidComponents } from '@formvk/element-plus'
import { createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/vue'
import { ElCheckbox } from 'element-plus'
import { ref, watch } from 'vue'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

const schema = createSchema({
  username: f.Input({ title: '用户名' }),
  role: f.Select({
    title: '角色',
    enum: [
      { label: '管理员', value: 'admin' },
      { label: '访客', value: 'guest' },
    ],
  }),
  birthday: f.DatePicker({ title: '生日' }),
  enabled: f.Switch({ title: '启用' }),
  hobbies: f.CheckboxGroup({
    title: '爱好',
    enum: [
      { label: '阅读', value: 'read' },
      { label: '运动', value: 'sport' },
      { label: '音乐', value: 'music' },
    ],
  }),
  gender: f.RadioGroup({
    title: '性别',
    enum: [
      { label: '男', value: 'male' },
      { label: '女', value: 'female' },
    ],
  }),
})

const form = createForm({
  pattern: 'disabled',
  values: {
    username: 'Alice',
    role: 'admin',
    birthday: '1995-06-01',
    enabled: true,
    hobbies: ['read'],
    gender: 'female',
  },
})
const disabled = ref(true)
const stackStyle = { display: 'grid', gap: '12px' }

watch(disabled, value => {
  // 表单级交互模式切换，等价于 Element Plus Form 的 disabled
  form.setPattern(value ? 'disabled' : 'editable')
})
</script>
