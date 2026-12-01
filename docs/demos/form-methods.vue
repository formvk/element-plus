<template>
  <OptionsProvider>
    <div :style="stackStyle">
      <Form :form="form" layout="vertical">
        <SchemaField :schema="schema" />
      </Form>
      <ElSpace wrap>
        <ElButton @click="setValues">setValues</ElButton>
        <ElButton @click="readValues">读取 values</ElButton>
        <ElButton @click="setCity">setValuesIn</ElButton>
        <ElButton @click="renameUsername">setFieldState</ElButton>
        <ElButton @click="validate">validate</ElButton>
        <ElButton @click="reset">reset</ElButton>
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
  username: f.Input({ title: '用户名', required: true }),
  age: f.InputNumber({ title: '年龄', componentProps: { min: 18 } }),
  city: f.Input({ title: '城市' }),
})

const form = createForm()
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

const setValues = () => {
  form.setValues({ username: 'Alice', age: 28, city: '杭州' })
}

const readValues = () => {
  output.value = JSON.stringify(form.values, null, 2)
}

const setCity = () => {
  form.setValuesIn('city', '上海')
}

const renameUsername = () => {
  form.setFieldState('username', state => {
    state.title = '账号'
  })
}

const validate = () => {
  form
    .validate()
    .then(() => {
      output.value = '校验通过'
    })
    .catch(() => {
      output.value = '校验失败，错误已写入对应字段'
    })
}

const reset = () => {
  form.reset()
  output.value = '已重置为初始值'
}
</script>
