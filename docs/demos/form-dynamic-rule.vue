<template>
  <OptionsProvider>
    <div :style="stackStyle">
      <Form :form="form" layout="vertical">
        <SchemaField :schema="schema" />
        <ElCheckbox v-model="required">昵称必填</ElCheckbox>
        <ElButton type="primary" :style="{ marginTop: '12px', justifySelf: 'start' }" @click="validate">
          校验
        </ElButton>
      </Form>
      <div v-if="result">{{ result }}</div>
    </div>
  </OptionsProvider>
</template>

<script setup lang="ts">
import { Form, arrayComponents, fieldComponents, voidComponents } from '@formvk/element-plus'
import { createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/vue'
import { ElButton, ElCheckbox } from 'element-plus'
import { ref, watch } from 'vue'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

const schema = createSchema({
  username: f.Input({ title: '姓名', required: true }),
  nickname: f.Input({ title: '昵称' }),
})

const form = createForm()
const required = ref(false)
const result = ref('')
const stackStyle = { display: 'grid', gap: '12px' }

watch(required, value => {
  // 动态修改字段的 required 状态并立即重新校验
  form.setFieldState('nickname', state => {
    state.required = value
  })
  form.validate('nickname').catch(() => {})
})

const validate = () => {
  form
    .validate()
    .then(() => {
      result.value = '校验通过'
    })
    .catch(() => {
      result.value = '校验失败，请检查字段'
    })
}
</script>
