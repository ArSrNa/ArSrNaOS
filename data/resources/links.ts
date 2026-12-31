import type { CardInfo, LinkType } from './types'

export const LINK_TYPES: readonly LinkType[] = ['git', 'cnb', 'sourceLink', 'demo', 'preview']

const CNB_ORIGIN = 'https://cnb.cool/'
const DEMO_ORIGIN = 'https://os-demo.arsrna.cn?path='

export function resolveLink(type: LinkType, value: string): string {
    if (type === 'cnb') return CNB_ORIGIN + value
    if (type === 'demo') return DEMO_ORIGIN + value
    return value
}

export function cardLinks({ link }: Pick<CardInfo, 'link'>) {
    if (!link) return []
    return LINK_TYPES
        .filter(type => Boolean(link[type]))
        .map(type => ({ type, url: resolveLink(type, link[type] as string) }))
}

export function hasCnbLink({ link, actions }: Pick<CardInfo, 'link' | 'actions'>) {
    if (link?.cnb) return true
    return Boolean(actions?.some(action => action.link.startsWith(CNB_ORIGIN)))
}
