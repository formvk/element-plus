<template>
  <OptionsProvider>
    <Form :form="form" layout="vertical" :size="size">
      <SchemaField :schema="schema" />
    </Form>
  </OptionsProvider>
</template>

<script setup lang="ts">
import { Form, arrayComponents, fieldComponents, voidComponents } from '@formvk/element-plus'
import { createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/vue'
import { computed, watch } from 'vue'

type Size = 'small' | 'default' | 'large'
type Mode = 'editable' | 'disabled' | 'readPretty'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

const schema = createSchema({
  size: f.Segmented({
    title: '尺寸',
    enum: [
      { label: 'small', value: 'small' },
      { label: 'default', value: 'default' },
      { label: 'large', value: 'large' },
    ],
  }),
  mode: f.Segmented({
    title: '交互模式',
    enum: [
      { label: 'editable', value: 'editable' },
      { label: 'disabled', value: 'disabled' },
      { label: 'readPretty', value: 'readPretty' },
    ],
  }),
  username: f.Input({ title: '用户名' }),
  role: f.Select({
    title: '角色',
    enum: [
      { label: '管理员', value: 'admin' },
      { label: '访客', value: 'guest' },
    ],
  }),
  enabled: f.Switch({ title: '启用' }),
})

const form = createForm({
  values: {
    size: 'default',
    mode: 'editable',
    username: 'Alice',
    role: 'admin',
    enabled: true,
  },
})
// 尺寸直接由表单值派生
const size = computed(() => form.getValuesIn('size') as Size)

watch(
  () => form.getValuesIn('mode') as Mode,
  value => {
    form.setPattern(value)
    // 开关字段自身保持可操作，避免切到 disabled / readPretty 后无法切回
    form.setFieldState('size', state => {
      state.pattern = 'editable'
    })
    form.setFieldState('mode', state => {
      state.pattern = 'editable'
    })
  }
)
</script>
