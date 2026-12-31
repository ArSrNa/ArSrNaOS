'use client'
import { createElement, useEffect, useRef } from 'react';
import 'ttml-lyrics';
import type { TTMLLyrics as TTMLLyricsElement } from 'ttml-lyrics';

export interface TTMLLyricsPlayerProps {
    src: string;
    currentTime?: number;
    alignPosition?: number;
    fontSize?: string;
    lineHeight?: string;
    lineGap?: string;
    letterSpacing?: string;
    timeOffset?: number;
    enableBlur?: boolean;
    enableScale?: boolean;
    enableEmphasize?: boolean;
    enableSpring?: boolean;
    showTranslation?: boolean;
    className?: string;
}

/**
 * `ttml-lyrics` Web Component 的 React 包装，需要通过 `next/dynamic` 关闭 SSR 使用。
 */
export default function TTMLLyricsPlayer({
    src,
    currentTime,
    alignPosition = 0.35,
    fontSize = '24px',
    lineHeight = '36px',
    lineGap = '8px',
    letterSpacing,
    timeOffset = 0,
    enableBlur = true,
    enableScale = true,
    enableEmphasize = true,
    enableSpring = true,
    showTranslation = true,
    className,
}: TTMLLyricsPlayerProps) {
    const elementRef = useRef<TTMLLyricsElement>(null);

    useEffect(() => {
        const el = elementRef.current;
        if (!el) return;
        const attrs: Record<string, string | undefined> = {
            src,
            'align-position': String(alignPosition),
            'font-size': fontSize,
            'line-height': lineHeight,
            'line-gap': lineGap,
            'letter-spacing': letterSpacing,
            'time-offset': String(timeOffset),
            'enable-blur': String(enableBlur),
            'enable-scale': String(enableScale),
            'enable-emphasize': String(enableEmphasize),
            'enable-spring': String(enableSpring),
            'show-translation': String(showTranslation),
        };
        for (const [name, value] of Object.entries(attrs)) {
            if (value === undefined) {
                if (el.hasAttribute(name)) el.removeAttribute(name);
            } else if (el.getAttribute(name) !== value) {
                el.setAttribute(name, value);
            }
        }
    }, [src, alignPosition, fontSize, lineHeight, lineGap, letterSpacing, timeOffset,
        enableBlur, enableScale, enableEmphasize, enableSpring, showTranslation]);

    useEffect(() => {
        if (currentTime !== undefined) elementRef.current?.setCurrentTime(currentTime, true);
    }, [currentTime]);

    return createElement('div', {
        className,
        style: { position: 'relative', width: '100%', height: '100%' },
    }, createElement('ttml-lyrics', {
        ref: elementRef,
        style: {
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            filter: 'invert(100%)',
        },
    }));
}
