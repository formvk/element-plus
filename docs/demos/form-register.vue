<template>
  <OptionsProvider>
    <div :style="stackStyle">
      <Form :form="form" :label-col="6" :wrapper-col="14" @auto-submit="handleAutoSubmit">
        <SchemaField :schema="schema" />
        <FormButtonGroup.FormItem>
          <Submit>注册</Submit>
          <Reset>重置</Reset>
        </FormButtonGroup.FormItem>
      </Form>
      <pre v-if="result" :style="preStyle">{{ result }}</pre>
    </div>
  </OptionsProvider>
</template>

<script setup lang="ts">
import {
  Form,
  FormButtonGroup,
  Reset,
  Submit,
  arrayComponents,
  fieldComponents,
  voidComponents,
} from '@formvk/element-plus'
import { createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/vue'
import { ElButton } from 'element-plus'
import { h, ref } from 'vue'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

const residences = [
  {
    label: '浙江',
    value: 'zhejiang',
    children: [{ label: '杭州', value: 'hangzhou', children: [{ label: '西湖', value: 'xihu' }] }],
  },
  {
    label: '江苏',
    value: 'jiangsu',
    children: [{ label: '南京', value: 'nanjing', children: [{ label: '玄武', value: 'xuanwu' }] }],
  },
]

const schema = createSchema({
  email: f.Input({ title: '邮箱', required: true, format: 'email' }),
  password: f.Password({ title: '密码', required: true }),
  confirm: f.Password({
    title: '确认密码',
    required: true,
    validator(value: string, _rule: any, ctx: any) {
      if (value && value !== ctx.form.values.password) return '两次输入的密码不一致'
    },
  }),
  nickname: f.Input({ title: '昵称', required: true }),
  residence: f.Cascader({ title: '居住地', required: true, enum: residences }),
  phone: f.Input({ title: '手机号', required: true, format: 'phone' }),
  website: f.Input({ title: '网站', componentProps: { placeholder: 'https://example.com' } }),
  intro: f.TextArea({
    title: '个人介绍',
    required: true,
    componentProps: { rows: 3, showWordLimit: true, maxlength: 100 },
  }),
  gender: f.Select({
    title: '性别',
    required: true,
    enum: [
      { label: '男', value: 'male' },
      { label: '女', value: 'female' },
      { label: '其他', value: 'other' },
    ],
  }),
  captcha: f.Input({
    title: '验证码',
    required: true,
    decoratorProps: {
      extra: '需要先完成人机验证',
      addonAfter: h(ElButton, null, () => '获取验证码'),
    },
  }),
  agreement: f.Checkbox({
    title: ' ',
    componentProps: { label: '我已阅读并同意相关协议' },
    validator: (value: boolean) => (value ? undefined : '请先同意协议'),
  }),
})

const form = createForm({
  values: {
    residence: ['zhejiang', 'hangzhou', 'xihu'],
    gender: 'male',
  },
})
const result = ref('')
const stackStyle = { display: 'grid', gap: '12px' }
const preStyle = {
  margin: 0,
  padding: '12px',
  borderRadius: '6px',
  background: 'var(--vp-c-bg-soft, #f5f5f5)',
  fontSize: '12px',
  whiteSpace: 'pre-wrap',
}

const handleAutoSubmit = (values: any) => {
  result.value = JSON.stringify(values)
}
</script>
