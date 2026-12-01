<template>
  <OptionsProvider>
    <div :style="stackStyle">
      <Form :form="form" layout="vertical">
        <SchemaField :schema="schema" />
      </Form>
      <div>
        <div :style="sectionTitleStyle">阅读态（readPretty）</div>
        <Form :form="readPrettyForm" layout="vertical" preview-text-placeholder="—">
          <SchemaField :schema="schema" />
        </Form>
      </div>
    </div>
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
  basic: f.TextArea({
    title: '基础文本域（rows: 2）',
    componentProps: { rows: 2, placeholder: '请输入内容' },
  }),
  autosize: f.TextArea({
    title: '自适应高度',
    componentProps: { autosize: true, placeholder: '输入多行内容自动增高' },
  }),
  autosizeRange: f.TextArea({
    title: '限制 2 ~ 4 行',
    componentProps: { autosize: { minRows: 2, maxRows: 4 } },
  }),
  limit: f.TextArea({
    title: '字数限制',
    componentProps: { maxlength: 30, showWordLimit: true, rows: 3 },
  }),
  limitOutside: f.TextArea({
    title: '字数统计在输入框外',
    componentProps: { maxlength: 30, showWordLimit: true, wordLimitPosition: 'outside', rows: 3 },
  }),
  clearable: f.TextArea({
    title: '可清空',
    componentProps: { clearable: true, rows: 2 },
  }),
  noResize: f.TextArea({
    title: '禁止拖拽缩放',
    componentProps: { resize: 'none', rows: 2 },
  }),
})

const createInitialValues = () => ({
  basic: 'hello',
  autosize: '第一行\n第二行\n第三行',
  autosizeRange: '这段内容超过两行，会被限制在最少 2 行、最多 4 行之间。',
  limit: '这段文字最多允许输入 30 个字符',
  limitOutside: '字数统计展示在输入框外部',
  clearable: '可以点击右侧按钮清空这段内容',
  noResize: '右下角不会展示拖拽缩放手柄',
})

const form = createForm({ values: createInitialValues() })
const readPrettyForm = createForm({ pattern: 'readPretty', values: createInitialValues() })
const stackStyle = { display: 'grid', gap: '16px' }
const sectionTitleStyle = { marginBottom: '12px', fontWeight: '600' }
</script>
