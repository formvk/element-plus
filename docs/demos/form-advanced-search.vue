<template>
  <OptionsProvider>
    <div :style="stackStyle">
      <Form :form="form" :style="panelStyle" @auto-submit="handleAutoSubmit">
        <SchemaField :schema="schema" />
        <div :style="{ textAlign: 'end' }">
          <ElSpace>
            <Submit>搜索</Submit>
            <Reset>清空</Reset>
            <ElButton link @click="expand = !expand">{{ expand ? '收起' : '展开' }}</ElButton>
          </ElSpace>
        </div>
      </Form>
      <div :style="resultStyle">{{ result ? `搜索条件：${result}` : '搜索结果列表' }}</div>
    </div>
  </OptionsProvider>
</template>

<script setup lang="ts">
import { Form, Reset, Submit, arrayComponents, fieldComponents, voidComponents } from '@formvk/element-plus'
import { createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/vue'
import { ElButton, ElSpace } from 'element-plus'
import { computed, ref } from 'vue'
import type { CSSProperties } from 'vue'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

const createSearchSchema = (count: number) =>
  createSchema({
    grid: f.FormGrid({
      componentProps: {
        minWidth: 220,
        minColumns: 1,
        maxColumns: 3,
        colWrap: true,
      },
      properties: Object.fromEntries(
        Array.from({ length: count }, (_, index) => {
          const key = `field-${index}`
          const title = `字段 ${index}`
          return [
            key,
            index % 3 === 1
              ? f.Select({
                  title,
                  required: true,
                  enum: [
                    { label: '选项一', value: '1' },
                    { label: '选项二', value: '2' },
                  ],
                })
              : f.Input({ title, required: true }),
          ]
        })
      ),
    }),
  })

const form = createForm()
const expand = ref(false)
const result = ref('')
const schema = computed(() => createSearchSchema(expand.value ? 10 : 6))
const stackStyle = { display: 'grid', gap: '16px' }
const panelStyle = {
  background: 'var(--el-fill-color-light, #f5f7fa)',
  borderRadius: '8px',
  padding: '24px',
}
const resultStyle: CSSProperties = {
  lineHeight: '120px',
  textAlign: 'center',
  background: 'var(--el-fill-color-light, #f5f7fa)',
  borderRadius: '8px',
}

const handleAutoSubmit = (values: any) => {
  result.value = JSON.stringify(values)
}
</script>
