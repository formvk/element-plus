# Input

单行文本输入组件，基于 Element Plus `Input` 封装。`modelValue` / `update:modelValue` 由表单内核自动注入，字段校验中时后缀会自动展示加载图标；阅读态自动切换为 `TextInput`。

<demo vue="../demos/input.vue" title="基础用法与状态" description="基础输入、可清空、禁用、只读、密码框、尺寸与校验，含 readPretty 阅读态" />

## 何时使用

- 需要录入单行文本，如姓名、标题、简短描述。
- 需要多行文本时使用同包导出的 `TextArea`。
- 需要密码录入或强度提示时使用 [Password](/components/password)。

## 常见状态

| 场景 | 用法 |
| --- | --- |
| 禁用 | `componentProps.disabled: true`，或在字段上设置 `pattern: 'disabled'` |
| 只读 | `componentProps.readonly: true`，保持输入框形态但不可编辑 |
| 可清空 | `componentProps.clearable: true`，清空时触发 `clear` 事件 |
| 密码框 | `componentProps: { type: 'password', showPassword: true }` |
| 尺寸 | `componentProps.size` 支持 `'large' \| 'default' \| 'small'`，文本域不生效 |

需要密码强度条或确认密码校验时，使用 [Password](/components/password)。

## 前后缀与复合输入

图标既可以通过 `prefixIcon` / `suffixIcon` 属性传入组件，也可以通过 `prefix` / `suffix` 插槽自定义；`prepend` / `append` 用于复合型输入。

<demo vue="../demos/input-affix.vue" title="前后缀、复合输入与清除图标" description="prefixIcon / suffixIcon 属性、prefix / suffix / prepend / append 插槽与自定义 clearIcon" />

插槽内容通过 Schema 顶层的 `content` 字段声明（不是 `componentProps`）。字符串会直接渲染；组件需要先 `markRaw` 再传入，否则会在 schema 状态处理时被丢弃：

```ts
const SearchIcon = markRaw(
  defineComponent({
    setup: () => () => h(ElIcon, null, () => h(Search)),
  })
)

const schema = createSchema({
  domain: f.Input({
    title: '域名',
    content: { prepend: 'http://', append: '.com' },
  }),
  keyword: f.Input({
    title: '关键字',
    content: { prefix: SearchIcon },
  }),
})
```

- 阅读态不渲染 `content` 插槽，只展示字段值；需要在阅读态也展示前后缀时，改用装饰器的 `decoratorProps.addonBefore` / `addonAfter`，见 [FormItem](/components/form-item)。
- `clearIcon` 用于替换清除按钮图标，例如 `componentProps: { clearable: true, clearIcon: CloseBold }`。
- `password-icon` 插槽依赖 `{ visible }` 作用域参数，`content` 不转发插槽参数，自定义密码图标请在模板中直接使用 `ElInput`。

## 文本域 TextArea

`TextArea` 是基于 `ElInput type="textarea"` 的独立具名导出，已包含在 `fieldComponents` 中，直接使用 `f.TextArea` 即可：

<demo vue="../demos/input-textarea.vue" title="文本域" description="rows、autosize、字数限制、可清空与禁止缩放，含 readPretty 阅读态" />

- 高度用 `rows` 控制；`autosize: true` 或 `autosize: { minRows, maxRows }` 让高度随内容自适应。
- `resize` 控制拖拽缩放方向：`'none' | 'both' | 'horizontal' | 'vertical'`。
- 字数限制使用 `maxlength` + `showWordLimit`，`wordLimitPosition: 'outside'` 把统计移到输入框外。
- `clearable` 对文本域同样生效。

## 格式化

`formatter` / `parser` 仅对 `type: 'text'` 生效：`formatter` 决定输入框中的展示格式，`parser` 从格式化文本中还原字段值，两者通常成对使用：

<demo vue="../demos/input-format.vue" title="formatter / parser 与事件" description="金额千分位格式化，以及 change / focus / blur / clear 事件日志" />

- 字段中保存的是 `parser` 的返回值，`formatter` 只影响展示。
- 阅读态展示字段原始值，不会套用 `formatter`。

## 事件

Element Plus 的输入事件在 `componentProps` 中以 `onXxx` 形式绑定，内核会把它们转换为组件事件：

| 事件 | 说明 |
| --- | --- |
| `onInput` | 输入时触发 |
| `onChange` | 值变化后失焦或按下回车时触发 |
| `onFocus` / `onBlur` | 聚焦 / 失焦，同时会同步字段的聚焦状态 |
| `onClear` | 点击清除按钮时触发 |
| `onKeydown` | 按键时触发 |

## 校验

- 必填声明 `required: true`；自定义规则用 `validator(value, rule, ctx)`，返回字符串作为错误信息。
- 校验反馈由 `FormItem` 渲染，`feedbackLayout` / `feedbackStatus` 等配置见 [FormItem](/components/form-item)。
- 依赖其它字段时可通过 `ctx.form.values` 读取当前表单值，例如确认密码。

## 属性

继承 Element Plus [`Input`](https://element-plus.org/zh-CN/component/input.html) 的属性，未列出的属性与 `ElInput` 一致并原样透传。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | `string \| number` | — | 字段值，由内核注入，无需手动传入 |
| `type` | `'text' \| 'password' \| 'textarea' \| ...` | `'text'` | 输入类型；文本域请优先使用 `TextArea` |
| `clearable` | `boolean` | `false` | 展示清除按钮 |
| `clearIcon` | `Component` | — | 自定义清除图标 |
| `showPassword` | `boolean` | `false` | 展示密码可见性切换按钮 |
| `disabled` | `boolean` | `false` | 禁用输入 |
| `readonly` | `boolean` | `false` | 只读，保持输入框形态但不可编辑 |
| `size` | `'large' \| 'default' \| 'small'` | — | 输入框尺寸，文本域不生效 |
| `prefixIcon` / `suffixIcon` | `Component \| string` | — | 前后缀图标 |
| `maxlength` / `minlength` | `number` | — | 最大 / 最小输入长度 |
| `showWordLimit` | `boolean` | `false` | 展示字数统计，仅 `text` / `textarea` 生效 |
| `wordLimitPosition` | `'inside' \| 'outside'` | `'inside'` | 字数统计位置 |
| `countGraphemes` | `(value: string) => number` | — | 自定义字数统计，适配 emoji 等字形 |
| `formatter` / `parser` | `(value: string) => string` | — | 格式化展示 / 还原值，仅 `text` 生效 |
| `autosize` | `boolean \| { minRows, maxRows }` | `false` | 文本域高度自适应 |
| `rows` | `number` | `2` | 文本域行数 |
| `resize` | `'none' \| 'both' \| 'horizontal' \| 'vertical'` | — | 文本域缩放方向 |
| `placeholder` | `string` | — | 占位文案 |

### 插槽

| 插槽 | 说明 |
| --- | --- |
| `prefix` / `suffix` | 输入框内部前后缀 |
| `prepend` / `append` | 输入框外部前置 / 后置内容（复合型输入） |
| `password-icon` | 自定义密码可见性图标，作用域参数 `{ visible }` |

在 Schema 中，除 `password-icon` 外的插槽通过顶层 `content` 传入，见[前后缀与复合输入](#前后缀与复合输入)。

## 阅读态

表单或字段处于 `readPretty` 模式时，`Input` 与 `TextArea` 自动切换为 `TextInput`，以纯文本展示值；空值展示 `Form` 的 `previewTextPlaceholder`。`content` 插槽与图标不会在阅读态渲染。
