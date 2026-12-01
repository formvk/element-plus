<template>
  <OptionsProvider>
    <Form :form="form" layout="vertical">
      <SchemaField :schema="schema" />
    </Form>
  </OptionsProvider>
</template>

<script setup lang="ts">
import { Calendar, CloseBold, Search } from '@element-plus/icons-vue'
import { Form, arrayComponents, fieldComponents, voidComponents } from '@formvk/element-plus'
import { createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/vue'
import { ElButton, ElIcon, ElOption, ElSelect } from 'element-plus'
import { defineComponent, h, markRaw, ref } from 'vue'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

// content 中的插槽内容用 markRaw 包装的组件承载，避免 schema 处理时丢失
const SearchPrefix = markRaw(
  defineComponent({
    name: 'SearchPrefix',
    setup() {
      return () => h(ElIcon, { class: 'el-input__icon' }, () => h(Search))
    },
  })
)
const CalendarSuffix = markRaw(
  defineComponent({
    name: 'CalendarSuffix',
    setup() {
      return () => h(ElIcon, { class: 'el-input__icon' }, () => h(Calendar))
    },
  })
)

const protocol = ref('https')
const ProtocolSelect = markRaw(
  defineComponent({
    name: 'ProtocolSelect',
    setup() {
      return () =>
        h(
          ElSelect,
          {
            modelValue: protocol.value,
            style: { width: '110px' },
            'onUpdate:modelValue': (value: string) => {
              protocol.value = value
            },
          },
          () => [h(ElOption, { label: 'https://', value: 'https' }), h(ElOption, { label: 'http://', value: 'http' })]
        )
    },
  })
)

const SearchButton = markRaw(
  defineComponent({
    name: 'SearchButton',
    setup() {
      return () => h(ElButton, { icon: markRaw(Search) })
    },
  })
)

const schema = createSchema({
  prefixIcon: f.Input({
    title: 'prefixIcon',
    componentProps: { prefixIcon: markRaw(Search), placeholder: '属性方式：前缀图标' },
  }),
  suffixIcon: f.Input({
    title: 'suffixIcon',
    componentProps: { suffixIcon: markRaw(Calendar), placeholder: '属性方式：后缀图标' },
  }),
  prefixSlot: f.Input({
    title: 'prefix 插槽',
    content: { prefix: SearchPrefix },
    componentProps: { placeholder: '插槽方式：前缀图标' },
  }),
  suffixSlot: f.Input({
    title: 'suffix 插槽',
    content: { suffix: CalendarSuffix },
    componentProps: { placeholder: '插槽方式：后缀图标' },
  }),
  prepend: f.Input({
    title: 'prepend',
    content: { prepend: 'http://' },
    componentProps: { placeholder: '请输入域名' },
  }),
  append: f.Input({
    title: 'append',
    content: { append: '.com' },
    componentProps: { placeholder: '请输入域名' },
  }),
  compound: f.Input({
    title: '复合输入',
    content: { prepend: ProtocolSelect, append: SearchButton },
    componentProps: { placeholder: '选择协议后输入地址' },
  }),
  clearIcon: f.Input({
    title: '自定义清除图标',
    componentProps: { clearable: true, clearIcon: markRaw(CloseBold) },
  }),
})

const form = createForm({
  values: {
    clearIcon: '可清空',
    compound: 'formvk.github.io',
  },
})
</script>
