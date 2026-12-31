import type { CardInfo } from './types'

export const application: CardInfo[] = [{
    id: 'esrgan',
    img: '/covers/application/esrgan.webp',
    title: 'ESRGAN超分辨率',
    description: '基于增强型超分辨率生成对抗网络开发，可实现图像与视频线条连续地提升分辨率',
    lang: 'Rust',
    framework: 'Tauri',
    actions: [{
        link: 'https://cnb.cool/arsrna/esrgan-app',
        icon: 'cnb',
        title: '源代码'
    }, {
        link: 'https://cnb.cool/xilonen/Real-ESRGAN',
        icon: 'cnb',
        title: '云原生运行'
    }, {
        link: 'https://www.arsrna.cn/app/esrgan',
        icon: 'download',
        title: '产品下载'
    }, {
        link: 'https://cloud.tencent.com/developer/article/2011313',
        icon: 'book',
        title: '服务器部署'
    }]
}, {
    id: 'piano-transcription',
    img: '/covers/application/piano-transcription-inference.webp',
    title: '钢琴扒谱（音频转midi）',
    description: '原项目（qiuqiangkong/piano_transcription_inference）转换到CNB上的运行环境，打开即可一键运行无需配置。',
    actions: [{
        link: 'https://cnb.cool/xilonen/piano_transcription_inference',
        icon: 'cnb',
        title: '源代码'
    }]
}, {
    id: 'cnb-next-eo',
    img: '/covers/application/cnb-next-eo.webp',
    title: 'CNB+Next+EO',
    description: 'Nextjs项目+CNB构建+EOPages自动化部署',
    actions: [{
        link: 'https://cnb.cool/arsrna/next-cnb-eo-demo',
        icon: 'cnb',
        title: '源代码'
    }, {
        link: 'https://cloud.tencent.com/developer/article/2533707',
        icon: 'book',
        title: '教程'
    }]
}, {
    id: 'cnb-latex',
    img: '/covers/application/cnb-latex.webp',
    title: 'CNB LaTeX编辑器',
    description: '在CNB上使用code-server+LaTeX写论文',
    actions: [{
        link: 'https://cnb.cool/arsrna/cnb-latex',
        icon: 'cnb',
        title: '源代码'
    }, {
        link: 'https://cloud.tencent.com/developer/article/2535825',
        icon: 'book',
        title: '构建教程'
    }]
}, {
    id: 'cnb-blender',
    img: '/covers/application/cnb-blender.webp',
    title: '云原生Blender渲染',
    description: '在CNB云原生开发环境使用Blender',
    actions: [{
        link: 'https://cnb.cool/arsrna/blender-docker',
        icon: 'cnb',
        title: '源代码'
    }, {
        link: 'https://cloud.tencent.com/developer/article/2496407',
        icon: 'book',
        title: '教程'
    }, {
        link: 'https://www.arsrna.cn/app/render',
        icon: 'link',
        title: 'ArRM介绍'
    }]
}, {
    id: 'cnb-comfyui',
    img: '/covers/application/cnb-comfyui.webp',
    title: '云原生ComfyUI',
    description: '在CNB云原生开发环境使用ComfyUI',
    actions: [{
        link: 'https://cnb.cool/arsrna/comfyui-cnb',
        icon: 'cnb',
        title: '源代码 / 文档'
    }]
}]
