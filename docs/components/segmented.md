# Segmented 分段控制器

在多个互斥选项之间切换，等价于 Element Plus 的 [Segmented](https://element-plus.org/zh-CN/component/segmented.html)，可直接作为 Schema 字段使用。

<demo vue="../demos/segmented.vue" title="基础用法 / block / disabled / readPretty" description="候选项写在 Schema 级 enum 上，阅读态自动渲染选中项文本" />

## 何时使用

- 需要在少量互斥选项中快速切换，且希望选项一目了然时。
- 作为表单字段时，值通过 Schema 双向绑定，与 `RadioGroup` 等价，但视觉更紧凑。

## 与 Element Plus 的差异

- 候选项统一写在 Schema 的 `enum` 上，桥接层会把 `dataSource` 映射为组件的 `options`；不要再用 `componentProps.options`。
- 阅读态（`readPretty`）会渲染选中项的 label 文本，无需额外配置。
- `disabled`、`size`、`block` 等属性既可以在 Schema 上声明，也可以通过 `componentProps` 传给 Element Plus 组件。

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `enum` | `Array<{ label, value, disabled? }>` | — | 候选选项，映射为 Segmented 的 `options` |
| `componentProps` | `SegmentedProps` | — | 透传给 Element Plus `Segmented`，如 `block`、`size`、`disabled` |
| `disabled` | `boolean` | `false` | 禁用当前字段 |
| `readPretty` | `boolean` | `false` | 阅读态，渲染选中项文本 |
| `default` | `any` | — | 默认值 |

其余字段属性（`title`、`required`、`validator`、`reactions` 等）与其它字段组件一致，见 [Form](/components/form)。
