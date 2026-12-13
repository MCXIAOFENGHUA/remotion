import type {CSSProperties, ReactNode} from 'react';
import {interpolate, useCurrentFrame} from 'remotion';

type Props = {
	children: ReactNode;
	delay?: number;
	duration?: number;
	translateY?: number;
	style?: CSSProperties;
};

/** 淡入 + 上浮。delay 用帧数算，别用秒，掰镜头时好对。 */
export const FadeIn = ({children, delay = 0, duration = 18, translateY = 24, style}: Props) => {
	const frame = useCurrentFrame();
	const p = interpolate(frame, [delay, delay + duration], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	return (
		<div style={{opacity: p, transform: `translateY(${(1 - p) * translateY}px)`, ...style}}>
			{children}
		</div>
	);
};
