<template>
  <OptionsProvider>
    <div :style="stackStyle">
      <Form :form="form" layout="vertical">
        <SchemaField :schema="schema" />
      </Form>
      <div :style="logStyle">
        <div :style="sectionTitleStyle">事件日志</div>
        <div>{{ logText }}</div>
      </div>
    </div>
  </OptionsProvider>
</template>

<script setup lang="ts">
import { Form, arrayComponents, fieldComponents, voidComponents } from '@formvk/element-plus'
import { createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/vue'
import { computed, ref } from 'vue'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

const events = ref<string[]>([])
const push = (name: string, value?: unknown) => {
  events.value = [`${name}${value === undefined ? '' : `: ${value}`}`, ...events.value].slice(0, 6)
}

const eventProps = {
  onChange: (value: string) => push('change', value),
  onFocus: () => push('focus'),
  onBlur: (event: FocusEvent) => push('blur', (event.target as HTMLInputElement)?.value),
  onClear: () => push('clear'),
} satisfies Record<string, (...args: any[]) => void>

const schema = createSchema({
  amount: f.Input({
    title: 'formatter / parser',
    componentProps: {
      placeholder: '请输入金额',
      formatter: (value: string) => (value ? `$ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',') : ''),
      parser: (value: string) => value.replace(/\$\s?|(,*)/g, ''),
    },
  }),
  events: f.Input({
    title: '监听输入事件',
    componentProps: {
      clearable: true,
      placeholder: '输入、聚焦、失焦或清空',
      ...eventProps,
    },
  }),
})

const form = createForm({
  values: {
    amount: '1234567',
    events: 'hello',
  },
})
const stackStyle = { display: 'grid', gap: '16px' }
const sectionTitleStyle = { marginBottom: '12px', fontWeight: '600' }
const logStyle = { padding: '12px', borderRadius: '8px', background: 'var(--vp-c-bg-soft, #f6f6f7)' }
const logText = computed(() => (events.value.length ? events.value.join('  |  ') : '暂无事件，交互后在此展示'))
</script>
