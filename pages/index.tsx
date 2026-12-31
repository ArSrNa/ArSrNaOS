import { CNBIcon } from '@/src/components';
import { BookIcon, ClockIcon, Code2Icon, CurlyBracesIcon, DownloadIcon, FrameIcon, Github, Link2Icon, LinkIcon, PackageIcon } from 'lucide-react';

import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import style from './index.module.scss';
import { Pill, PillStatus } from '@/src/components/ui/shadcn-io/pill';
import { Separator } from '@/components/ui/separator';
import { cardLinks, categories, hasCnbLink, type CardInfo, type LinkType, type ActionIcon } from '@/data/resources';
import Link from 'next/link';
import { ImageZoom } from '@/src/components/ui/shadcn-io/image-zoom';
import { Badge } from '@/components/ui/badge';
import type { ReactNode } from 'react';

const itemClass = 'grid lg:grid-cols-3 sm:grid-cols-2 xs:grid-cols-1 gap-5';
const cardBtnClass = 'flex flex-row gap-2 rounded-md px-2 py-1 border border-border hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50 transition-all cursor-pointer items-center text-sm';

const linkIconEnum: Record<LinkType, ReactNode> = {
    git: <Github size={18} />,
    cnb: <CNBIcon />,
    sourceLink: <PackageIcon size={18} />,
    demo: <CurlyBracesIcon size={18} />,
    preview: <Link2Icon size={18} />,
};

const linkNameEnum: Record<LinkType, string> = {
    git: 'Github',
    cnb: 'CNB',
    sourceLink: 'NPM',
    demo: 'Demo',
    preview: '演示',
};

const actionIconEnum: Record<ActionIcon, ReactNode> = {
    cnb: <CNBIcon />,
    download: <DownloadIcon size={18} />,
    book: <BookIcon size={18} />,
    link: <LinkIcon size={18} />,
};

function FooterAction({ link }: { link: NonNullable<CardInfo['link']> }) {
    return cardLinks({ link }).map(({ type, url }) => (
        <Link className={cardBtnClass} href={url} key={type} target='_blank'>
            {linkIconEnum[type]} {linkNameEnum[type]}
        </Link>
    ));
}

export default function Home() {
    return (
        <div className='space-y-10'>
            <div>
                <div style={{ zIndex: 1, position: 'absolute', padding: 50, color: 'white' }}>
                    <div className='title' style={{ letterSpacing: 3 }}>ArSrNa 资源与应用</div>
                    <span className='lead'>开源资源中心</span>
                </div>
                <img src='/images/index.webp' className='hdpic' />
            </div>

            {categories.map(({ id, name, items }) => (<section key={id} className='space-y-5'>
                <h1 className='font-bold text-2xl'>{name}</h1>
                <div className={itemClass}>
                    {items.map(({
                        id: cardId, title, img, description, link, lang, framework, actions, date
                    }) => (
                        <Card key={cardId}>
                            <CardHeader>
                                <div className='flex items-center gap-2 flex-wrap'>
                                    <CardTitle>{title}</CardTitle>
                                    {!hasCnbLink({ link, actions }) && (
                                        <Badge variant='outline' className='text-muted-foreground font-normal'>未开源</Badge>
                                    )}
                                </div>
                                <CardDescription className='h-5'>{description}</CardDescription>
                            </CardHeader>
                            <Separator />
                            <CardContent>
                                <ImageZoom>
                                    <img
                                        src={img}
                                        alt={title}
                                        className="w-full h-40 object-scale-down" />
                                </ImageZoom>
                                <Separator className='my-2' />
                                <div className='flex flex-wrap gap-1'>
                                    {lang && <Pill>
                                        <PillStatus>
                                            <Code2Icon className="text-emerald-500" size={12} />
                                            {lang}
                                        </PillStatus>
                                        语言
                                    </Pill>}

                                    {framework && <Pill>
                                        <PillStatus>
                                            <FrameIcon className="text-purple-500" size={12} />
                                            {framework}
                                        </PillStatus>
                                        构建
                                    </Pill>}
                                </div>

                                {link?.cnb && <div className='mt-2 flex flex-wrap gap-1'>
                                    <img className='object-scale-down' src={`https://commit.cool/badge/build/pipelines/${link.cnb}`} />
                                    <img className='object-scale-down' src={`https://commit.cool/badge/license/${link.cnb}`} />
                                    <img className='object-scale-down' src={`https://commit.cool/badge/commits/${link.cnb}`} />
                                    <img className='object-scale-down' src={`https://commit.cool/badge/build/duration/${link.cnb}`} />
                                    <img className='object-scale-down' src={`https://cnb.cool/${link.cnb}/-/badge/git/latest/testing/unit/coverage`} />
                                </div>}

                                {date && <div className='flex items-center gap-1 text-muted-foreground'>
                                    <ClockIcon size={20} />
                                    <div>发布时间：{date}</div>
                                </div>}
                            </CardContent>
                            <Separator />
                            <CardFooter className={style['card-btn']}>
                                <div className='flex flex-row gap-2 flex-wrap'>
                                    {link && <FooterAction link={link} />}
                                    {actions && actions.map(m => <Link className={cardBtnClass} href={m.link} key={m.link} target='_blank'>
                                        {actionIconEnum[m.icon]} {m.title}
                                    </Link>)}
                                </div>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </section>))}
        </div>
    );
}
