<template>
  <OptionsProvider>
    <div :style="stackStyle">
      <ElSpace wrap>
        <span>尺寸</span>
        <ElSegmented v-model="size" :options="sizeOptions" />
        <span>交互模式</span>
        <ElSegmented v-model="mode" :options="modeOptions" />
      </ElSpace>
      <Form :form="form" layout="vertical" :size="size">
        <SchemaField :schema="schema" />
      </Form>
    </div>
  </OptionsProvider>
</template>

<script setup lang="ts">
import { Form, arrayComponents, fieldComponents, voidComponents } from '@formvk/element-plus'
import { createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/vue'
import { ElSegmented, ElSpace } from 'element-plus'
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
  enabled: f.Switch({ title: '启用' }),
})

type Size = 'small' | 'default' | 'large'
type Mode = 'editable' | 'disabled' | 'readPretty'

const sizeOptions: { label: string; value: Size }[] = [
  { label: 'small', value: 'small' },
  { label: 'default', value: 'default' },
  { label: 'large', value: 'large' },
]

const modeOptions: { label: string; value: Mode }[] = [
  { label: 'editable', value: 'editable' },
  { label: 'disabled', value: 'disabled' },
  { label: 'readPretty', value: 'readPretty' },
]

const form = createForm({
  values: { username: 'Alice', role: 'admin', enabled: true },
})
const size = ref<Size>('default')
const mode = ref<Mode>('editable')
const stackStyle = { display: 'grid', gap: '12px' }

watch(mode, value => {
  form.setPattern(value)
})
</script>
