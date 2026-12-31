import { ui } from './ui'
import { av } from './av'
import { websites } from './websites'
import { dataProcess } from './data-process'
import { application } from './application'
import { hardware } from './hardware'

export const categories = [
    { id: 'ui', name: 'UI组件', items: ui },
    { id: 'av', name: '音视频', items: av },
    { id: 'hardware', name: '硬件、嵌入式', items: hardware },
    { id: 'websites', name: '网站', items: websites },
    { id: 'data', name: '数据处理', items: dataProcess },
    { id: 'application', name: '综合应用', items: application },
] as const

export type ResourceCategory = (typeof categories)[number]
export type { ActionIcon, CardAction, CardInfo, LinkType } from './types'
export { LINK_TYPES, resolveLink, cardLinks, hasCnbLink } from './links'
