<template>
  <OptionsProvider>
    <div :style="stackStyle">
      <Form :form="form" @auto-submit="handleAutoSubmit">
        <SchemaField :schema="mainSchema" />
        <ElSpace>
          <Submit>提交分组</Submit>
          <ElButton @click="popup.open()">新增成员</ElButton>
        </ElSpace>
      </Form>
      <div>
        <div :style="titleStyle">成员列表</div>
        <template v-if="users.length">
          <div v-for="user in users" :key="user.id">{{ `${user.name} - ${user.age}` }}</div>
        </template>
        <div v-else :style="{ color: 'var(--vp-c-text-2, #666)' }">暂无成员</div>
      </div>
      <PopupForm type="modal" :popup="popup" title="新增成员" :schema="userSchema" />
      <div v-if="result">{{ `主表单提交：${result}` }}</div>
    </div>
  </OptionsProvider>
</template>

<script setup lang="ts">
import { Form, PopupForm, Submit, arrayComponents, fieldComponents, voidComponents } from '@formvk/element-plus'
import { PopupModel } from '@formvk/models'
import { createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/vue'
import { ElButton, ElSpace } from 'element-plus'
import { ref } from 'vue'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

interface IUserValue {
  id: string
  name?: string
  age?: number
}

const mainSchema = createSchema({
  group: f.Input({ title: '分组名称', required: true }),
})

const userSchema = createSchema({
  name: f.Input({ title: '用户名', required: true }),
  age: f.InputNumber({ title: '年龄', required: true }),
})

const form = createForm()
const users = ref<IUserValue[]>([])
const result = ref('')
const stackStyle = { display: 'grid', gap: '12px' }
const titleStyle = { fontWeight: '600', marginBottom: '8px' }

// 弹窗表单提交后回写主表单所在页面的数据，实现多表单联动
const popup = new PopupModel<IUserValue>(async values => {
  users.value = [...users.value, { ...values, id: `${Date.now()}-${users.value.length}` }]
  return true
})

const handleAutoSubmit = (values: any) => {
  result.value = JSON.stringify(values)
}
</script>
