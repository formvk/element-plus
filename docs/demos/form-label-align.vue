<template>
  <OptionsProvider>
    <div :style="stackStyle">
      <div :style="controlStyle">
        <span>Form Align：</span>
        <ElRadioGroup v-model="formLabelPosition">
          <ElRadioButton value="left">Left</ElRadioButton>
          <ElRadioButton value="right">Right</ElRadioButton>
          <ElRadioButton value="top">Top</ElRadioButton>
        </ElRadioGroup>
      </div>
      <div :style="controlStyle">
        <span>Form Item Align：</span>
        <ElRadioGroup v-model="itemLabelPosition">
          <ElRadioButton value="">Empty</ElRadioButton>
          <ElRadioButton value="left">Left</ElRadioButton>
          <ElRadioButton value="right">Right</ElRadioButton>
          <ElRadioButton value="top">Top</ElRadioButton>
        </ElRadioGroup>
      </div>
      <Form :form="form" :layout="formLayout" :label-align="formLabelAlign" :label-width="120">
        <SchemaField :schema="schema" hot-reload />
      </Form>
    </div>
  </OptionsProvider>
</template>

<script setup lang="ts">
import { Form, arrayComponents, fieldComponents, voidComponents } from '@formvk/element-plus'
import { createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/vue'
import { ElRadioButton, ElRadioGroup } from 'element-plus'
import { computed, ref } from 'vue'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

const formLabelPosition = ref<'left' | 'right' | 'top'>('right')
const itemLabelPosition = ref<'' | 'left' | 'right' | 'top'>('')

const formLayout = computed(() => (formLabelPosition.value === 'top' ? 'vertical' : 'horizontal'))
const formLabelAlign = computed(() => (formLabelPosition.value === 'top' ? 'left' : formLabelPosition.value))

const itemDecoratorProps = computed(() => {
  switch (itemLabelPosition.value) {
    case 'left':
      return { layout: 'horizontal' as const, labelAlign: 'left' as const }
    case 'right':
      return { layout: 'horizontal' as const, labelAlign: 'right' as const }
    case 'top':
      return { layout: 'vertical' as const, labelAlign: 'left' as const }
    default:
      return {}
  }
})

// 单项水平位置变化时重新生成 schema，配合 hot-reload 让 decoratorProps 重新生效
const schema = computed(() =>
  createSchema({
    name: f.Input({ title: 'Name', decoratorProps: itemDecoratorProps.value }),
    region: f.Input({ title: 'Activity zone', decoratorProps: itemDecoratorProps.value }),
    type: f.Input({ title: 'Activity form', decoratorProps: itemDecoratorProps.value }),
  })
)

const form = createForm({ values: { name: '', region: '', type: '' } })
const stackStyle = { display: 'grid', gap: '12px' }
const controlStyle = { display: 'flex', alignItems: 'center', gap: '8px' }
</script>
