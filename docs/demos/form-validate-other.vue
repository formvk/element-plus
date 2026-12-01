<template>
  <OptionsProvider>
    <div :style="stackStyle">
      <Form :form="form" :label-col="6" :wrapper-col="14">
        <SchemaField :schema="schema" />
        <ElSpace>
          <Submit @submit="handleSubmit" @submit-failed="handleSubmitFailed">提交</Submit>
          <Reset>重置</Reset>
        </ElSpace>
      </Form>
      <!-- 预留结果行高度，避免提交结果出现时撑高 demo -->
      <div :style="{ minHeight: '22px' }">{{ result }}</div>
    </div>
  </OptionsProvider>
</template>

<script setup lang="ts">
import { Form, Reset, Submit, arrayComponents, fieldComponents, voidComponents } from '@formvk/element-plus'
import { createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/vue'
import { ElSpace } from 'element-plus'
import { ref } from 'vue'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

const schema = createSchema({
  select: f.Select({
    title: 'Select',
    required: true,
    enum: [
      { label: '中国', value: 'china' },
      { label: '美国', value: 'usa' },
    ],
  }),
  colors: f.Select({
    title: 'Select[multiple]',
    required: true,
    enum: [
      { label: '红', value: 'red' },
      { label: '绿', value: 'green' },
      { label: '蓝', value: 'blue' },
    ],
    componentProps: { multiple: true },
  }),
  gender: f.RadioGroup({
    title: 'RadioGroup',
    required: true,
    enum: [
      { label: '选项一', value: 'a' },
      { label: '选项二', value: 'b' },
    ],
  }),
  hobbies: f.CheckboxGroup({
    title: 'CheckboxGroup',
    required: true,
    enum: [
      { label: '阅读', value: 'read' },
      { label: '运动', value: 'sport' },
      { label: '音乐', value: 'music' },
    ],
  }),
  enabled: f.Switch({
    title: 'Switch',
    validator: (value: boolean) => (value ? undefined : '请打开开关'),
  }),
  date: f.DatePicker({ title: 'DatePicker', required: true }),
  upload: f.Upload({
    title: 'Upload',
    validator: (value: any[]) => (!Array.isArray(value) || value.length === 0 ? '请上传文件' : undefined),
    componentProps: { action: '#', beforeUpload: () => false, textContent: '选择文件' },
  }),
})

const form = createForm()
const result = ref('')
const stackStyle = { display: 'grid', gap: '12px' }

const handleSubmit = () => {
  result.value = '校验通过，提交成功'
}

const handleSubmitFailed = () => {
  result.value = '存在未通过校验的字段'
}
</script>
