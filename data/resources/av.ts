import type { CardInfo } from './types'

export const av: CardInfo[] = [{
    id: 'openvod',
    img: '/covers/av/openvod.webp',
    title: 'OpenVOD',
    description: '集转码、压缩、加密、媒资管理、分发、存储一体的解决方案。AI友好、云原生快速启动部署',
    lang: 'Go+Typescript',
    framework: 'Next.js',
    link: {
        git: 'https://github.com/ArSrNa/openvod',
        cnb: 'arsrna/media/openvod',
        preview: 'https://live.arsrna.cn/vod?id=48063902',
        sourceLink: 'https://www.npmjs.com/package/openvod-jssdk'
    }
}, {
    id: 'lyric-db',
    img: '/covers/av/lyric.webp',
    title: 'Lyric DB',
    description: 'ttml歌词库，提供歌词搜索API与CNB提交',
    lang: 'Typescript',
    framework: 'Next.js',
    link: {
        cnb: 'arsrna/lyrics-db',
        preview: 'https://lyric.arsrna.cn'
    }
}, {
    id: 'ttml-lyrics',
    img: '/covers/av/ttml-lyrics.webp',
    title: 'TTML 歌词播放器（实验）',
    description: 'Apple Music风格的TTML逐词高亮歌词渲染器，零运行时依赖的Web Component',
    lang: 'Typescript',
    framework: 'Vite',
    link: {
        cnb: 'arsrna/os/ttml-lyrics',
        sourceLink: 'https://www.npmjs.com/package/ttml-lyrics',
        demo: '/docs/ttml-lyrics'
    }
}, {
    id: 'react-av-timeline',
    img: '/covers/av/react-av-timeline.webp',
    title: 'React 音视频时间轴',
    description: 'react音视频时间轴',
    lang: 'TypeScript',
    framework: 'React Vite',
    link: {
        git: 'https://github.com/ArSrNa/react-timeline',
        cnb: 'arsrna/os/react-timeline',
        sourceLink: 'https://www.npmjs.com/package/react-av-timeline',
        demo: '/docs/react-av-timeline'
    }
}, {
    id: 'rife-video-interpolation',
    img: '/covers/av/rife-video-interpolation.webp',
    title: 'RIFE视频超帧NPC',
    description: 'CNB上的视频补帧，可直接在NPC运行，无需打开环境',
    lang: 'Python',
    framework: 'NCNN',
    link: {
        git: 'https://cnb.cool/xilonen/RIFE',
        cnb: 'xilonen/RIFE',
        preview: 'https://cnb.cool/xilonen/RIFE/-/issues/1'
    }
}, {
    id: 'ltc-generator',
    img: '/covers/av/ltc-generator.webp',
    title: 'LTC信号发生器',
    description: '纯前端生成SMPTE时间码（LTC）',
    lang: 'TypeScript',
    framework: 'Vue+TSC',
    link: {
        sourceLink: 'https://www.npmjs.com/package/smpte-generator',
        preview: 'https://smpte.arsrna.cn'
    }
}, {
    id: 'react-lrcplayer',
    img: '/covers/av/react-lrcplayer.webp',
    title: 'React 带歌词简易播放器',
    description: '实现标题副标题显示，封面展示，原生audio播放器，lrc歌词同步显示（需提前转换为json）',
    lang: 'TypeScript',
    framework: 'React Vite',
    link: {
        git: 'https://github.com/ArSrNa/React-LRCPlayer',
        cnb: 'arsrna/os/React-LRCPlayer',
        sourceLink: 'https://www.npmjs.com/package/react-lrcplayer',
        demo: '/docs/react-lrcplayer'
    }
}, {
    id: 'react-visualize-player',
    img: '/covers/av/react-visualize-player.webp',
    title: 'React 可视化播放器',
    description: '一个可视化播放器demo（原神生日会《提瓦特民谣》）Timeline+Player',
    lang: 'TypeScript',
    framework: 'React Vite',
    link: {
        cnb: 'arsrna/visualize-music',
        preview: '/demo/visualize-player'
    }
}]
