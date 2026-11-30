import type { Schema } from '@formvk/schema'

/** 数组项 schema 超出元组长度时的取用策略 */
export type ArrayItemSchemaMode = 'first' | 'loop'

/**
 * 取数组项对应的 schema：
 * - `items` 为单个 schema 时直接返回；
 * - 索引在元组长度内按位置返回；
 * - 索引越界时，`first` 回退到第一项，`loop` 按索引循环。
 */
export const getArrayItemSchema = (
  items: Schema['items'] | undefined,
  index: number,
  mode: ArrayItemSchemaMode = 'first'
): Schema | undefined => {
  if (!items) return
  if (!Array.isArray(items)) return items
  if (!items.length) return
  if (index < items.length) return items[index]
  return mode === 'loop' ? items[index % items.length] : items[0]
}
