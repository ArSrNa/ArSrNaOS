import type { Meta, StoryObj } from '@storybook/nextjs';
import 'ttml-lyrics';
import type { TTMLLyrics as TTMLLyricsElement } from 'ttml-lyrics';
import { createElement, forwardRef, useEffect, useRef, useState } from 'react';
import { defaultInfo } from '@/data/visualize-player/assets';

const { music } = defaultInfo;
const DEMO_TTML_SRC = encodeURI('/demo_res/visualize-player/提瓦特民谣.xml');
const DEMO_DURATION = 30000;

interface LineClickDetail {
    index: number;
    startTime: number;
    endTime: number;
}

interface TTMLLyricsProps {
    /** TTML 文件 URL，设置后自动 fetch 并解析 */
    src?: string;
    /** `<audio>` / `<video>` 元素的 CSS 选择器，用于自动同步 */
    audio?: string;
    /** 直接传入 TTML XML 文本（通过 setLyricLines 加载） */
    ttml?: string;
    /** 当前播放时间（ms），改动时立即 seek */
    currentTime?: number;
    /** 歌词时间偏移（ms），正值提前、负值延后 */
    timeOffset?: number;
    /** 焦点行在视口中的位置（0 ~ 1） */
    alignPosition?: number;
    /** 歌词字号（数字按 px，支持 CSS 长度） */
    fontSize?: string;
    /** 歌词行高（数字按 px，支持 CSS 长度） */
    lineHeight?: string;
    /** 行与行之间的上下间距 */
    lineGap?: string;
    /** 字间距 */
    letterSpacing?: string;
    /** 逐词遮罩柔和度（行高的倍数） */
    wordFadeWidth?: number;
    /** 判定为间奏的静默时长阈值（ms） */
    interludeGap?: number;
    /** 弹簧刚度，留空时按行间隔自适应 */
    springStiffness?: number;
    /** 弹簧阻尼，留空时按行间隔自适应 */
    springDamping?: number;
    /** 非聚焦行模糊 */
    enableBlur?: boolean;
    /** 非聚焦行缩放 */
    enableScale?: boolean;
    /** 长词强调动画 */
    enableEmphasize?: boolean;
    /** 弹簧滚动动画 */
    enableSpring?: boolean;
    /** 显示翻译 */
    showTranslation?: boolean;
    /** 脏话打码模式：none 或 obscene */
    maskMode?: 'none' | 'obscene';
    /** 歌词视口高度（px） */
    height?: number;
    /** 歌词视口背景 */
    background?: string;
    /** 绑定媒体元素（对应 setAudio API） */
    media?: HTMLMediaElement | null;
    /** 点击歌词行时触发（detail 包含 index / startTime / endTime） */
    onLineClick?: (detail: LineClickDetail) => void;
}

/**
 * `<ttml-lyrics>` 是零依赖的 Web Component，这里用 React 包装以接入 Storybook controls。
 */
const TTMLLyricsView = forwardRef<TTMLLyricsElement, TTMLLyricsProps>(function TTMLLyricsView({
    src,
    audio,
    ttml,
    currentTime,
    timeOffset = 0,
    alignPosition = 0.35,
    fontSize = '24px',
    lineHeight = '36px',
    lineGap = '8px',
    letterSpacing,
    wordFadeWidth = 0.5,
    interludeGap = 7000,
    springStiffness,
    springDamping,
    enableBlur = true,
    enableScale = true,
    enableEmphasize = true,
    enableSpring = true,
    showTranslation = true,
    maskMode = 'none',
    height = 460,
    background = 'linear-gradient(135deg, #23233a 0%, #0e0e18 100%)',
    media,
    onLineClick,
}, forwardedRef) {
    const innerRef = useRef<TTMLLyricsElement>(null);
    const clickHandlerRef = useRef(onLineClick);
    clickHandlerRef.current = onLineClick;

    const setRef = (node: TTMLLyricsElement | null) => {
        innerRef.current = node;
        if (typeof forwardedRef === 'function') forwardedRef(node);
        else if (forwardedRef) forwardedRef.current = node;
    };

    useEffect(() => {
        const el = innerRef.current;
        if (!el) return;
        const attrs: Record<string, string | undefined> = {
            src,
            audio,
            'time-offset': String(timeOffset),
            'align-position': String(alignPosition),
            'font-size': fontSize,
            'line-height': lineHeight,
            'line-gap': lineGap,
            'letter-spacing': letterSpacing,
            'word-fade-width': String(wordFadeWidth),
            'interlude-gap': String(interludeGap),
            'spring-stiffness': springStiffness === undefined ? undefined : String(springStiffness),
            'spring-damping': springDamping === undefined ? undefined : String(springDamping),
            'enable-blur': String(enableBlur),
            'enable-scale': String(enableScale),
            'enable-emphasize': String(enableEmphasize),
            'enable-spring': String(enableSpring),
            'show-translation': String(showTranslation),
            'mask-mode': maskMode,
        };
        for (const [name, value] of Object.entries(attrs)) {
            if (value === undefined) {
                if (el.hasAttribute(name)) el.removeAttribute(name);
            } else if (el.getAttribute(name) !== value) {
                el.setAttribute(name, value);
            }
        }
    }, [src, audio, timeOffset, alignPosition, fontSize, lineHeight, lineGap, letterSpacing,
        wordFadeWidth, interludeGap, springStiffness, springDamping, enableBlur, enableScale,
        enableEmphasize, enableSpring, showTranslation, maskMode]);

    useEffect(() => {
        if (currentTime !== undefined) innerRef.current?.setCurrentTime(currentTime, true);
    }, [currentTime]);

    useEffect(() => {
        if (!ttml) return;
        innerRef.current?.setLyricLines(ttml).catch(() => {});
    }, [ttml]);

    useEffect(() => {
        if (media === undefined) return;
        innerRef.current?.setAudio(media);
    }, [media]);

    useEffect(() => {
        const el = innerRef.current;
        if (!el) return;
        const handleLineClick = (event: Event) => {
            clickHandlerRef.current?.((event as CustomEvent<LineClickDetail>).detail);
        };
        el.addEventListener('lineclick', handleLineClick);
        return () => el.removeEventListener('lineclick', handleLineClick);
    }, []);

    return createElement('div', {
        style: {
            width: '100%',
            height,
            background,
            borderRadius: 12,
            overflow: 'hidden',
        },
    }, createElement('ttml-lyrics', {
        ref: setRef,
        style: { width: '100%', height: '100%' },
    }));
});

const FEATURE_TTML = `<tt xmlns="http://www.w3.org/ns/ttml" xmlns:ttm="http://www.w3.org/ns/ttml#metadata" xmlns:itunes="http://music.apple.com/lyric-ttml-internal" xmlns:amll="http://www.example.com/ns/amll" itunes:timing="Word">
<head><metadata>
<ttm:agent type="person" xml:id="v1"/>
<ttm:agent type="person" xml:id="v2"/>
<amll:meta key="musicName" value="TTML 特效演示"/>
<amll:meta key="artists" value="ArSrNa"/>
</metadata></head>
<body dur="00:30.000"><div begin="00:00.000" end="00:30.000">
<p begin="00:00.000" end="00:04.500" ttm:agent="v1" itunes:key="L1">
<span begin="00:00.000" end="00:01.000">逐</span><span begin="00:01.000" end="00:02.000">词</span><span begin="00:02.000" end="00:03.200">遮罩</span><span begin="00:03.200" end="00:04.500">扫光</span>
<span ttm:role="x-translation">Word-by-word mask sweep</span>
</p>
<p begin="00:04.500" end="00:09.000" ttm:agent="v2" itunes:key="L2">
<span begin="00:04.500" end="00:05.500">双人</span><span begin="00:05.500" end="00:06.500">合唱</span><span begin="00:06.500" end="00:07.500">左右</span><span begin="00:07.500" end="00:09.000">分栏</span>
<span ttm:role="x-bg" begin="00:04.500" end="00:09.000"><span begin="00:04.500" end="00:06.500">(Echo</span> <span begin="00:06.500" end="00:09.000">voice)</span></span>
<span ttm:role="x-translation">Duet with background vocal</span>
</p>
<p begin="00:09.000" end="00:13.000" ttm:agent="v1" itunes:key="L3">
<span begin="00:09.000" end="00:10.200">间奏</span><span begin="00:10.200" end="00:11.500">呼吸</span><span begin="00:11.500" end="00:13.000">圆点</span>
<span ttm:role="x-translation">Interlude breathing dots</span>
</p>
<p begin="00:22.000" end="00:26.000" ttm:agent="v1" itunes:key="L4">
<span begin="00:22.000" end="00:23.200">脏话</span><span begin="00:23.200" end="00:24.400" itunes:obscene="true">damn</span><span begin="00:24.400" end="00:26.000">打码</span>
<span ttm:role="x-translation">Obscene word masking</span>
</p>
<p begin="00:26.000" end="00:30.000" ttm:agent="v2" itunes:key="L5">
<span begin="00:26.000" end="00:27.000">弹簧</span><span begin="00:27.000" end="00:28.000">滚动</span><span begin="00:28.000" end="00:29.000">模糊</span><span begin="00:29.000" end="00:30.000">缩放</span>
<span ttm:role="x-translation">Spring scroll, blur &amp; scale</span>
</p>
</div></body></tt>`;

const common: TTMLLyricsProps = {
    background: 'linear-gradient(135deg, #23233a 0%, #0e0e18 100%)',
    height: 460,
    fontSize: '24px',
    lineHeight: '36px',
    lineGap: '8px',
    alignPosition: 0.35,
    timeOffset: 0,
    wordFadeWidth: 0.5,
    interludeGap: 7000,
    enableBlur: true,
    enableScale: true,
    enableEmphasize: true,
    enableSpring: true,
    showTranslation: true,
    maskMode: 'none',
};

const meta = {
    title: 'ttml-lyrics',
    component: TTMLLyricsView,
    args: common,
    parameters: {
        layout: 'padded',
        docs: {
            description: {
                component: '> **实验性说明**：本项目为实验项目，为测试模型审美能力基准的项目，可能出现较多意料之外的bug\n\nApple Music 风格的 TTML 逐词高亮歌词渲染器，零运行时依赖的 Web Component，兼容 Apple Music 导出的 TTML 文件。支持逐词遮罩、翻译 / 罗马音、双人合唱分栏、和声、脏话打码与间奏呼吸圆点，可绑定 `<audio>` 自动同步或通过 `setCurrentTime()` 手动驱动。源码：[cnb.cool/arsrna/os/ttml-lyrics](https://cnb.cool/arsrna/os/ttml-lyrics)。',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        src: { description: 'TTML 文件 URL', control: 'text' },
        audio: { description: '`<audio>` / `<video>` 的 CSS 选择器', control: 'text' },
        ttml: { control: false },
        media: { control: false },
        onLineClick: { control: false, action: 'lineclick' },
        currentTime: { description: '当前播放时间（ms）', control: { type: 'number', min: 0, step: 100 } },
        timeOffset: { description: '歌词时间偏移（ms）', control: { type: 'range', min: -5000, max: 5000, step: 100 } },
        alignPosition: { description: '焦点行在视口中的位置（0 ~ 1）', control: { type: 'range', min: 0, max: 1, step: 0.05 } },
        fontSize: { description: '歌词字号', control: 'text' },
        lineHeight: { description: '歌词行高', control: 'text' },
        lineGap: { description: '行间距', control: 'text' },
        letterSpacing: { description: '字间距', control: 'text' },
        wordFadeWidth: { description: '逐词遮罩柔和度（行高倍数）', control: { type: 'range', min: 0, max: 2, step: 0.1 } },
        interludeGap: { description: '间奏判定阈值（ms）', control: { type: 'number', min: 1000, step: 500 } },
        springStiffness: { description: '弹簧刚度（留空自适应）', control: 'number' },
        springDamping: { description: '弹簧阻尼（留空自适应）', control: 'number' },
        enableBlur: { description: '非聚焦行模糊', control: 'boolean' },
        enableScale: { description: '非聚焦行缩放', control: 'boolean' },
        enableEmphasize: { description: '长词强调动画', control: 'boolean' },
        enableSpring: { description: '弹簧滚动动画', control: 'boolean' },
        showTranslation: { description: '显示翻译', control: 'boolean' },
        maskMode: { description: '脏话打码模式', control: 'inline-radio', options: ['none', 'obscene'] },
        height: { description: '歌词视口高度（px）', control: { type: 'range', min: 200, max: 800, step: 20 } },
        background: { description: '歌词视口背景', control: 'color' },
    },
} satisfies Meta<typeof TTMLLyricsView>;

export default meta;
type Story = StoryObj<typeof meta>;

function AudioSyncDemo(args: TTMLLyricsProps) {
    const [audioEl, setAudioEl] = useState<HTMLAudioElement | null>(null);
    return (
        <div>
            <audio ref={setAudioEl} controls src={music} style={{ width: '100%', marginBottom: 12 }} />
            <TTMLLyricsView {...args} src={DEMO_TTML_SRC} media={audioEl} />
        </div>
    );
}

export const 默认: Story = {
    args: {
        ...common,
        src: DEMO_TTML_SRC,
    },
    parameters: {
        docs: {
            description: {
                story: '通过 `src` 加载 TTML 文件，并用 `setAudio()` 绑定 `<audio>` 自动同步播放进度。原生 HTML 中可直接写成 `<ttml-lyrics src="lyrics.ttml" audio="#player"></ttml-lyrics>`。',
            },
        },
    },
    render: (args) => <AudioSyncDemo {...args} />,
};

function VirtualClockDemo(args: TTMLLyricsProps) {
    const [time, setTime] = useState(0);
    const [playing, setPlaying] = useState(true);
    const lyricsRef = useRef<TTMLLyricsElement>(null);
    const timeRef = useRef(0);
    const lastTs = useRef<number | null>(null);

    useEffect(() => {
        if (!playing) {
            lastTs.current = null;
            return;
        }
        let raf = 0;
        const step = (ts: number) => {
            if (lastTs.current !== null) {
                const next = timeRef.current + (ts - lastTs.current);
                if (next >= DEMO_DURATION) {
                    timeRef.current = 0;
                    setTime(0);
                    lyricsRef.current?.setCurrentTime(0, true);
                } else {
                    timeRef.current = next;
                    setTime(next);
                    lyricsRef.current?.setCurrentTime(next);
                }
            }
            lastTs.current = ts;
            raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
        return () => {
            cancelAnimationFrame(raf);
            lastTs.current = null;
        };
    }, [playing]);

    const seek = (ms: number) => {
        setPlaying(false);
        timeRef.current = ms;
        setTime(ms);
        lyricsRef.current?.setCurrentTime(ms, true);
    };

    return (
        <div style={{ color: '#fff' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                <button onClick={() => setPlaying((v) => !v)}>{playing ? '暂停' : '播放'}</button>
                <input
                    type="range"
                    min={0}
                    max={DEMO_DURATION}
                    step={100}
                    value={Math.round(time)}
                    onChange={(e) => seek(Number(e.target.value))}
                    style={{ flex: 1 }}
                />
                <span style={{ fontVariantNumeric: 'tabular-nums', minWidth: 90 }}>
                    {(time / 1000).toFixed(1)}s / 30.0s
                </span>
            </div>
            <TTMLLyricsView
                {...args}
                ref={lyricsRef}
                ttml={FEATURE_TTML}
                onLineClick={(detail) => seek(detail.startTime)}
            />
        </div>
    );
}

export const 逐词动效与完整特性: Story = {
    args: {
        ...common,
        maskMode: 'obscene',
    },
    parameters: {
        docs: {
            description: {
                story: '无需音频，使用虚拟时钟演示逐词遮罩扫光、内联翻译、双人合唱左右分栏（v1 / v2）、和声 `x-bg`、间奏呼吸圆点与 `itunes:obscene` 脏话打码（`mask-mode="obscene"`）。点击任意歌词行可跳转进度。',
            },
        },
    },
    render: (args) => <VirtualClockDemo {...args} />,
};

function ManualDriveDemo(args: TTMLLyricsProps) {
    const [time, setTime] = useState(0);
    const lyricsRef = useRef<TTMLLyricsElement>(null);

    const seek = (ms: number) => {
        setTime(ms);
        lyricsRef.current?.setCurrentTime(ms, true);
    };

    return (
        <div style={{ color: '#fff' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                <span>setCurrentTime(ms, true)</span>
                <input
                    type="range"
                    min={0}
                    max={DEMO_DURATION}
                    step={100}
                    value={time}
                    onChange={(e) => seek(Number(e.target.value))}
                    style={{ flex: 1 }}
                />
                <span style={{ fontVariantNumeric: 'tabular-nums', minWidth: 70 }}>{(time / 1000).toFixed(1)}s</span>
            </div>
            <TTMLLyricsView
                {...args}
                ref={lyricsRef}
                ttml={FEATURE_TTML}
                onLineClick={(detail) => seek(detail.startTime)}
            />
        </div>
    );
}

export const 手动驱动与点击跳转: Story = {
    args: {
        ...common,
        enableSpring: false,
    },
    parameters: {
        docs: {
            description: {
                story: '接入播放器 SDK 时无需 `<audio>` 元素：通过 `setLyricLines()` 加载歌词，在播放器时间回调中调用 `setCurrentTime(ms)`，拖拽进度条时传 `isSeek = true` 直接定位。监听 `lineclick` 事件可点击歌词行跳转。',
            },
        },
    },
    render: (args) => <ManualDriveDemo {...args} />,
};

export const 音频选择器绑定: Story = {
    args: {
        ...common,
        src: DEMO_TTML_SRC,
        audio: '#ttml-selector-demo-audio',
    },
    parameters: {
        docs: {
            description: {
                story: '声明式用法：给 `<audio>` 设置 id，再通过 `audio` 属性传入 CSS 选择器，组件内部通过单个 `requestAnimationFrame` 循环读取 `currentTime` 驱动歌词。',
            },
        },
    },
    render: (args) => (
        <div>
            <audio id="ttml-selector-demo-audio" controls src={music} style={{ width: '100%', marginBottom: 12 }} />
            <TTMLLyricsView {...args} />
        </div>
    ),
};
