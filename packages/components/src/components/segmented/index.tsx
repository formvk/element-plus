import { connect, mapProps, mapReadPretty } from '@formvk/vue'
import { ElSegmented } from 'element-plus'

import { TextSelect } from '../preview-text'

/**
 * 分段控制器。候选项走 Schema 级 enum（自动映射为 dataSource -> options），
 * 与 Radio / Select 保持一致。
 */
export const Segmented: typeof ElSegmented = connect(
  ElSegmented,
  mapProps({
    dataSource: 'options',
  }),
  mapReadPretty(TextSelect)
)
