export type ActionIcon = 'cnb' | 'download' | 'book' | 'link'

export type LinkType = 'git' | 'cnb' | 'sourceLink' | 'demo' | 'preview'

export interface CardAction {
    link: string
    icon: ActionIcon
    title: string
}

export interface CardInfo {
    id: string
    img: string
    title: string
    description: string
    date?: string
    lang?: string
    framework?: string
    link?: Partial<Record<LinkType, string>>
    actions?: CardAction[]
}
