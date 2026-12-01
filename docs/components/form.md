# Form

表单容器，内部集成 `FormProvider`、`FormLayout` 与阅读态占位符上下文，并接管原生提交事件。传入 `form` 时创建独立的表单上下文；未传入时自动从父级获取表单实例。

<demo vue="../demos/form-basic.vue" title="基本使用 / auto-submit / auto-submit-failed" description="提交成功与校验失败分别触发对应回调" />

<demo vue="../demos/form-component.vue" title="component / previewTextPlaceholder" description="component 替换渲染容器，previewTextPlaceholder 控制阅读态空值" />

## 何时使用

- 作为任何 Schema 驱动表单的根节点，承载 `createForm()` 创建的表单实例。
- 需要统一配置表单布局、阅读态空值占位符或提交 / 校验失败回调时。
- 需要把表单渲染到非 `<form>` 容器（如自定义组件、弹窗内容）时，使用 `component` 替换容器。

## 表单实例方法

`Form` 只负责上下文与布局，数据读写、校验、提交与状态切换都通过 `createForm()` 创建的表单实例完成。子组件内可以用 `useForm()` 读取当前实例。

| 方法 / 属性 | 说明 |
| --- | --- |
| `setValues(values, strategy?)` | 批量写入字段值 |
| `setValuesIn(pattern, value)` | 写入指定路径的值，如 `profile.contact.email` |
| `values` / `getValuesIn(pattern)` | 读取全部值 / 指定路径的值 |
| `validate(pattern?)` | 校验全表或指定路径，失败时 reject 反馈数组 |
| `submit(onSubmit?)` | 先校验，通过后执行提交回调 |
| `reset(pattern?, options?)` | 恢复初始值；`forceClear` 可改为清空 |
| `setFieldState(pattern, setter)` | 修改字段状态，如 `title`、`required`、`componentProps` |
| `query(pattern)` | 按路径查询字段，支持 `*` 通配 |
| `setPattern(pattern)` | 切换表单交互模式：`editable` / `readOnly` / `disabled` / `readPretty` |
| `setSubmitting` / `setLoading` / `setValidating` | 切换表单级加载与校验状态 |
| `values` / `initialValues` | 当前值与初始值 |

<demo vue="../demos/form-methods.vue" title="表单方法调用" description="通过外部按钮调用 setValues / getValues / validate / reset / setFieldState，结果实时输出" />

## 提交与重置

- 原生提交：`Form` 拦截容器 `submit` 事件，转为 `form.submit()`，校验失败时进入 `auto-submit-failed`。
- 按钮提交：使用 [Submit](/components/submit)，未传 `onSubmit` 时走原生 submit，传入后手动调用 `form.submit`。
- 外部提交：弹窗、工具栏等表单外部的按钮直接调用 `form.submit()`。
- 重置：使用 [Reset](/components/reset) 或 `form.reset()`，需要重置后校验时传 `validate` 选项。

<demo vue="../demos/form-validate-only.vue" title="仅校验 / 提交按钮可用性" description="表单值变化时只执行校验，根据结果控制提交按钮的 disabled" />

## 表单布局

`Form` 的布局属性直接下发给内部 `FormLayout`，支持 `horizontal` / `vertical` / `inline` 三种布局；窄屏下可通过 `FormLayout` 的 `breakpoints` 数组属性做响应式切换。

<demo vue="../demos/form-layout-basic.vue" title="layout：horizontal / vertical / inline" description="切换布局方向查看 label 与控件的排列变化" />

单个字段通过 Schema 的 `decoratorProps.layout` 覆盖全局布局，即可在同一张表单里混用多种布局：

<demo vue="../demos/form-mixed-layout.vue" title="单字段覆盖 layout" description="Form 保持 horizontal，个别字段切换为 vertical / inline" />

label 宽度、对齐与换行（对应 Element Plus 的 `label-width` 与 `label-position`）写在不同层级：

<demo vue="../demos/form-layout-width.vue" title="labelWrap / labelWidth / labelAlign / colon" description="长 label 换行、固定宽度、左右对齐与冒号控制" />

<demo vue="../demos/form-layout-col.vue" title="labelCol / wrapperCol" description="label 占 4 列，控件占 8 列" />

## 尺寸、禁用与变体

`size` 通过 `Form` 下发；禁用与阅读态既可以整体切换表单实例，也可以按字段声明：

<demo vue="../demos/form-size-pattern.vue" title="size / editable / disabled / readPretty" description="切换表单尺寸，并通过 form.setPattern 整体切换交互模式" />

```ts
form.setPattern('disabled')
form.setPattern('readPretty')

// 单个字段：Schema 上声明
f.Input({ title: '姓名', disabled: true })
f.Input({ title: '姓名', readPretty: true })
```

禁用整个表单（对应 Element Plus 的 `disabled`）时，`setPattern('disabled')` 会递归作用到所有字段与控件：

<demo vue="../demos/form-disabled.vue" title="表单禁用" description="切换 Checkbox 统一启用 / 禁用输入、选择、日期、开关、多选与单选" />

Element Plus 控件没有 `variant` 概念，本包用 `FormItem` 的 `inset` / `bordered` 描述控件形态：

<demo vue="../demos/form-variant.vue" title="表单变体" description="default / inset / borderless 三种控件形态整体切换" />

## 必选样式

Element Plus 用 `hide-required-asterisk` 隐藏必填星号；本包通过 `FormItem` 的 `asterisk` 逐项控制，可以用表达式按字段的 `required` 状态批量派生：

<demo vue="../demos/form-required-mark.vue" title="必选样式" description="默认只给必填字段显示星号，也可以整体隐藏" />

```ts
// 只有 required 字段在 requiredMark 为 true 时显示星号
decoratorProps: { asterisk: '{{$values.requiredMark ? $self.required : false}}' }
```

> `require-asterisk-position` 没有直接对应实现，需要把星号放在 label 右侧时可在 label 中自行拼接节点。

## 字段监听

Element Plus 没有 `Form.useWatch`。本包的表单值基于 `@formvk/reactive`，在 `computed` 或模板中读取 `form.getValuesIn(path)` / `form.values` 会自动建立响应式依赖，值变化时只更新读取过的部分：

<demo vue="../demos/form-watch.vue" title="字段监听" description="computed 中读取姓名，年龄变化不会触发该面板更新" />

需要把表单数据同步到上层组件（如 Pinia / 全局状态）时，使用 `onFormValuesChange` effect：

<demo vue="../demos/form-global-state.vue" title="表单数据存储于上层组件" description="通过 useFormEffects + onFormValuesChange 把值同步到外部 state" />

## 校验

校验的完整配方见[表单校验](/guide/how-to/validation)，这里覆盖 Form 页面中的主要校验场景。Element Plus 的 `rules` 与当前实现的对应关系：

| Element Plus | 当前实现 |
| --- | --- |
| `:model` | `createForm({ values })` |
| `prop` | 字段在 Schema 中的属性名即字段路径 |
| `rules` 必填 | Schema 上的 `required: true` |
| `rules` 长度 / 数值范围 | `minLength` / `maxLength` / `minimum` / `maximum` |
| `rules` 格式 | `format`（如 `'email'`、`'url'`、`'phone'`）或 `pattern` |
| `rules` 数组长度 / 唯一性 | `minItems` / `maxItems` / `uniqueItems` |
| 自定义规则 | `validator(value, rule, ctx)`，支持返回 `Promise` |
| `validate()` | `form.validate()` 或 `<Submit>` |
| `resetFields()` | `<Reset>` |

### 非阻塞校验

<demo vue="../demos/validation-warning.vue" title="非阻塞 warning 与 onBlur 异步校验" description="年龄低于 18 只展示告警仍可提交；用户名在失焦后模拟远程查重" />

### 校验时机

规则中的 `triggerType` 控制触发时机：`onInput`（默认）、`onBlur`、`onFocus`：

<demo vue="../demos/form-validate-trigger.vue" title="校验时机" description="同一规则分别按失焦与输入触发" />

> Element Plus 的 `validate-on-rule-change` 没有内置开关；异步查重建议放在 `onBlur` 触发，并在校验函数内部自行防抖。

### 动态校验规则

通过 `form.setFieldState` 修改字段的 `required` / `validator` 等状态，即可动态调整规则：

<demo vue="../demos/form-dynamic-rule.vue" title="动态校验规则" description="勾选后昵称变为必填，并立即重新校验" />

### 校验与更新依赖

跨字段校验用 `validator` 的 `ctx.form.values` 读取整表值；需要在依赖字段变化时重新校验时，在 `reactions` 中调用 `field.validate()`：

<demo vue="../demos/form-dependencies.vue" title="校验与更新依赖" description="修改密码后自动重新校验确认密码" />

### 校验其他组件

选择器、单选 / 多选组、开关、日期与上传等组件同样可以声明规则：

<demo vue="../demos/form-validate-other.vue" title="校验其他组件" description="Select / RadioGroup / CheckboxGroup / Switch / DatePicker / Upload 的必填校验" />

### 滑动到错误字段

Element Plus 的 `scroll-to-error` 没有内置开关。提交失败时可以从 `auto-submit-failed` 或 `form.validate()` 的反馈中定位第一个错误字段，再滚动到对应 DOM：

<demo vue="../demos/form-scroll-to-error.vue" title="滑动到错误字段" description="提交失败后滚动到第一个错误字段，也可以主动滚动到指定字段" />

### 静态反馈状态

需要手动展示 error / warning / success / pending 时，使用 `FormItem` 的 `decoratorProps.feedbackStatus` / `feedbackText` / `feedbackIcon`：

<demo vue="../demos/form-item-feedback.vue" title="feedbackStatus / feedbackText / feedbackLayout / feedbackIcon" description="通过下拉框切换 feedbackLayout，表达式会实时同步到所有字段" />

## 嵌套字段与字段路径

对象嵌套使用 `f.Object`，数组使用数组组件；读写与校验通过 `.` 分隔的字段路径定位，支持 `*` 通配：

<demo vue="../demos/form-nested.vue" title="嵌套对象、数组与路径操作" description="通过 setValuesIn / getValuesIn / validate('skills.*') 操作深层字段" />

- Element Plus 中通过字段前缀统一加前缀的场景，在本包中直接用 `f.Object` 嵌套表达（`f.Object({ name: ... })` 即 `name.xxx` 路径）。
- 数组路径从 `0` 开始，如 `skills.0`、`skills.1`；通配校验用 `skills.*`。
- 数组内的对象字段同样支持完整路径，如 `users.0.name`。

一个 `FormItem` 中组合多个控件（如地址、生日）时，也可以用 `f.Object` 分组：

<demo vue="../demos/form-complex-control.vue" title="复杂一点的控件" description="地址、生日等复合字段用 f.Object 分组，路径自动拼接" />

## 动态增减字段

动态表单项在本包中对应数组组件，增删、复制、上下移动与拖拽排序由 `ArrayBase` 统一提供：

<demo vue="../demos/array-items.vue" title="ArrayItems：动态增减" description="数组项的添加与删除，每项是一个对象" />

<demo vue="../demos/array-cards.vue" title="ArrayCards：卡片式动态增减" description="每个数组项渲染为独立卡片" />

<demo vue="../demos/array-tabs.vue" title="ArrayTabs：标签页式动态增减" description="数组项切换为 Tabs，校验错误会展示在标签上" />

<demo vue="../demos/array-table.vue" title="ArrayTable：表格式动态增减" description="表格内的增删与上下移动" />

<demo vue="../demos/array-base.vue" title="SortHandle：拖拽排序与操作回调" description="排序手柄、复制、上移、下移以及 onAdd / onRemove 等回调" />

嵌套数组（项目里再包含成员数组）同样可以组合：

<demo vue="../demos/form-dynamic-complex.vue" title="复杂的动态增减表单项" description="ArrayCards 内嵌 ArrayItems，两级动态增减" />

## 自定义表单控件

任意 Vue 控件都可以通过 `connect` + `mapProps` 接入 Schema：值映射、事件转换与阅读态都在桥接层完成。

<demo vue="../demos/form-custom-control.vue" title="自定义表单控件" description="价格 + 币种的复合控件，通过 connect 注入 modelValue / onUpdate:modelValue" />

表单存储格式与控件需要的格式不一致时（例如存时间戳、控件用 `Date`），在 `mapProps` 中做双向转换，等价于 Element Plus 的 `value-format` 或手动格式化：

<demo vue="../demos/form-get-value-props.vue" title="值格式转换" description="表单存时间戳，DatePicker 内显示 Date，提交后仍是数字" />

更多自定义控件与自定义装饰器的写法见[接入自定义组件](/guide/how-to/custom-component)。

## 多表单与弹窗

多个独立的 `createForm` 实例 + 显式回调即可实现多表单联动；弹窗表单推荐直接使用 [PopupForm](/containers/popup)：

<demo vue="../demos/form-context.vue" title="多表单联动" description="弹窗表单提交后把数据回写到页面上的成员列表" />

<demo vue="../demos/popup-form.vue" title="弹出层中的新建表单" description="Modal / Drawer 表单，提交与关闭交给 PopupModel 管理" />

## 业务场景示例

<demo vue="../demos/form-login.vue" title="登录框" description="账号密码、记住我与提交按钮" />

<demo vue="../demos/form-inline-login.vue" title="内联登录栏" description="inline 布局的登录栏，适合放在页头" />

<demo vue="../demos/form-register.vue" title="注册新用户" description="跨字段确认密码、级联选择、验证码、协议勾选等完整注册表单" />

<demo vue="../demos/form-advanced-search.vue" title="高级搜索" description="FormGrid 多列布局，支持展开 / 收起与重置" />

<demo vue="../demos/form-time-controls.vue" title="时间类控件" description="DatePicker / DatePicker[showTime] / MonthPicker / RangePicker / TimePicker" />

## Element Plus Form 能力对照

本包基于 Schema 与表单实例工作，不渲染 Element Plus 的 `form` 组合式 API。常见能力对应关系如下：

| Element Plus Form | 本包 |
| --- | --- |
| `:model` | `createForm({ values })` / `useForm()` |
| `prop` | 字段在 Schema 中的属性名即字段路径 |
| `rules` | Schema 的 `required` / `format` / `validator`，见[表单校验](/guide/how-to/validation) |
| `validate()` | `form.validate()` / [Submit](/components/submit) |
| `resetFields()` | `form.reset()` / [Reset](/components/reset) |
| `clearValidate()` | `form.validate()` 只写反馈不提交，见「仅校验」示例 |
| `inline` | `layout="inline"` |
| `label-position` | `layout` + `labelAlign` |
| `label-width` | `labelWidth` |
| `label-suffix` / `require-asterisk-position` | 未内置；在 label 中自行拼接节点 |
| `hide-required-asterisk` | `FormItem` 的 `asterisk` |
| `size` | `size` |
| `disabled`（表单级） | `form.setPattern('disabled')` |
| `status-icon` | `content.suffix` 读取 `field.validateStatus`，或 `decoratorProps.feedbackIcon` |
| `show-message` | `decoratorProps.feedbackLayout: 'none'` |
| `validate-on-rule-change` | `setFieldState` + `form.validate()`，见「动态校验规则」 |
| `scroll-to-error` / `scroll-into-view-options` | 未内置；提交失败时从 `auto-submit-failed` 的反馈中自行定位 |
| `Form.useWatch` | 在 `computed` 中读取 `form.getValuesIn()` / `form.values` |
| `dependencies` | Schema 的 `reactions`，见「校验与更新依赖」 |
| `Form.List` | [ArrayItems](/components/array-items) 等数组组件，见[数组字段操作](/guide/how-to/array) |
| `Form.Provider` 多表单 | 多个独立 `createForm()` 实例 + 显式回调；弹窗用 [PopupForm](/containers/popup) |
| `getValueProps` / `normalize` | 桥接组件的 `connect` + `mapProps`，见[接入自定义组件](/guide/how-to/custom-component) |
| `Form.Item tooltip` / `extra` | `decoratorProps.tooltip` / `extra`，tooltip 图标用 `tooltipIcon` |
| `validateMessages` / `messageVariables` | 未提供全局文案模板，校验文案写在规则的 `message` 或校验函数返回值中 |
| `classNames` 语义化样式 | 未提供；使用 `FormItem` 的 `style` / `className` 或样式覆盖 |

## 属性

Element Plus 参考：[Form](https://element-plus.org/zh-CN/component/form.html)。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `form` | `Form` | — | 由 `createForm` 创建的表单实例；不传时从父级上下文获取 |
| `component` | `string` | `'form'` | 渲染容器 |
| `preview-text-placeholder` | `VNodeChild` | `'N/A'` | 阅读态空值占位符，通过 `Placeholder` 上下文下发 |
| `@auto-submit` | `(values) => any` | — | 表单提交且校验通过后的回调 |
| `@auto-submit-failed` | `(feedbacks) => void` | — | 提交校验失败后的回调 |
| 其他 | `IFormLayoutProps` | — | 透传给内部 `FormLayout`，见 [FormLayout](/components/form-layout) |

## 注意事项

- 既没有传入 `form`、也不存在父级表单上下文时，会抛出 `must pass form instance by createForm` 错误。
- 容器的原生 `submit` 事件会被自动拦截（`preventDefault`），转而调用 `form.submit()`，校验失败时进入 `auto-submit-failed`。
- `createForm` 返回的是 `markRaw` 包装的对象，不具备 Vue 的组件级响应式；但字段状态与表单值基于 `@formvk/reactive`，在 `computed` / 模板中读取会自动收集依赖。
- `Form` 的 `size`、`layout`、`colon` 等布局属性只影响 `FormItem` 的渲染，不改变字段值。
- [Submit](/components/submit) 在未传入 `onSubmit` 时以原生 submit 按钮工作，同样会触发这里的提交逻辑。
- 数组元组（`items` 为数组）与 `itemSchemaMode` 的用法见 [ArrayBase](/components/array-base) 的「items 为数组（元组）」章节。
