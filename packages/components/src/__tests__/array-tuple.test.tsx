import { createSchema } from '@formvk/vue'
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import { Form } from '../index'
import { OptionsProvider, SchemaField, createForm, f } from './helpers'

const flush = () => new Promise(resolve => setTimeout(resolve, 0))

/** 元组 items：第一项为姓名，第二项为邮箱 */
const tuple = () => [f.Object({ name: f.Input({ title: '姓名' }) }), f.Object({ email: f.Input({ title: '邮箱' }) })]

const mountUsers = async (usersSchema: any, values: any[]) => {
  const form = createForm({ values: { users: values } })
  const wrapper = mount(() => (
    <OptionsProvider>
      <Form form={form}>
        <SchemaField schema={createSchema({ users: usersSchema })} />
      </Form>
    </OptionsProvider>
  ))
  await flush()
  return wrapper
}

const inputValues = (wrapper: ReturnType<typeof mount>) =>
  wrapper.findAll('input').map(input => (input.element as HTMLInputElement).value)

const countOf = (text: string, keyword: string) => text.split(keyword).length - 1

/** 4 条数据、2 个元素的元组：越界索引 2 落在 items[0]，索引 3 落在 items[1] */
const outOfRangeValues = [
  { name: 'alice' },
  { email: 'bob@example.com' },
  { name: 'carol' },
  { email: 'dave@example.com' },
]

const itemCreators: [string, (options?: any) => any][] = [
  ['ArrayItems', options => f.ArrayItems(tuple(), options)],
  ['ArrayCards', options => f.ArrayCards(tuple(), options)],
  ['ArrayCollapse', options => f.ArrayCollapse(tuple(), options)],
  ['ArrayTabs', options => f.ArrayTabs(tuple(), options)],
]

describe('数组组件支持 items 数组（元组）', () => {
  it('ArrayItems 按索引匹配 items schema', async () => {
    const wrapper = await mountUsers(f.ArrayItems(tuple()), [{ name: 'alice' }, { email: 'bob@example.com' }])
    expect(wrapper.text()).toContain('姓名')
    expect(wrapper.text()).toContain('邮箱')
    expect(inputValues(wrapper)).toEqual(['alice', 'bob@example.com'])
    wrapper.unmount()
  })

  it('ArrayCards 按索引匹配 items schema', async () => {
    const wrapper = await mountUsers(f.ArrayCards(tuple()), [{ name: 'alice' }, { email: 'bob@example.com' }])
    expect(wrapper.text()).toContain('姓名')
    expect(wrapper.text()).toContain('邮箱')
    expect(inputValues(wrapper)).toEqual(['alice', 'bob@example.com'])
    wrapper.unmount()
  })

  it('ArrayCollapse 按索引匹配 items schema', async () => {
    const wrapper = await mountUsers(f.ArrayCollapse(tuple()), [{ name: 'alice' }, { email: 'bob@example.com' }])
    expect(wrapper.text()).toContain('姓名')
    expect(wrapper.text()).toContain('邮箱')
    expect(inputValues(wrapper)).toEqual(['alice', 'bob@example.com'])
    wrapper.unmount()
  })

  it('ArrayTabs 按索引匹配 items schema', async () => {
    const wrapper = await mountUsers(f.ArrayTabs(tuple()), [{ name: 'alice' }, { email: 'bob@example.com' }])
    expect(wrapper.text()).toContain('姓名')
    expect(wrapper.text()).toContain('邮箱')
    expect(inputValues(wrapper)).toEqual(['alice', 'bob@example.com'])
    wrapper.unmount()
  })

  it('ArrayTable 合并 items 元组中的列', async () => {
    const wrapper = await mountUsers(
      f.ArrayTable([
        f.Object({
          name: f.Column({ componentProps: { title: '姓名', dataIndex: 'name' }, properties: { name: f.Input() } }),
        }),
        f.Object({
          email: f.Column({ componentProps: { title: '邮箱', dataIndex: 'email' }, properties: { email: f.Input() } }),
        }),
      ]),
      [{ name: 'alice' }, { email: 'bob@example.com' }]
    )
    expect(wrapper.findAll('.el-table th').map(th => th.text())).toEqual(['姓名', '邮箱'])
    wrapper.unmount()
  })
})

describe.each(itemCreators)('%s 元组越界时的 schema 取用策略', (_, create) => {
  it('默认 first：越界项复用 items[0]', async () => {
    const wrapper = await mountUsers(create(), outOfRangeValues)
    const text = wrapper.text()
    expect(countOf(text, '姓名')).toBe(3)
    expect(countOf(text, '邮箱')).toBe(1)
    expect(inputValues(wrapper)).toEqual(['alice', 'bob@example.com', 'carol', ''])
    wrapper.unmount()
  })

  it('loop：越界项按索引循环取 items', async () => {
    const wrapper = await mountUsers(create({ componentProps: { itemSchemaMode: 'loop' } }), outOfRangeValues)
    const text = wrapper.text()
    expect(countOf(text, '姓名')).toBe(2)
    expect(countOf(text, '邮箱')).toBe(2)
    expect(inputValues(wrapper)).toEqual(['alice', 'bob@example.com', 'carol', 'dave@example.com'])
    wrapper.unmount()
  })
})
