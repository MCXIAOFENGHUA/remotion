import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, FONT} from '../config';

type Props = {
	text: string;
	delay?: number;
	size?: number;
};

// 把 [高亮词] 拆出来单独上色
const split = (text: string) =>
	text
		.split(/(\[[^\]]+\])/g)
		.filter(Boolean)
		.map((part) =>
			part.startsWith('[')
				? {text: part.slice(1, -1), hi: true}
				: {text: part, hi: false},
		);

/** 底部单行字幕，用 [方括号] 标记要强调的词。 */
export const Caption = ({text, delay = 0, size = 52}: Props) => {
	const frame = useCurrentFrame();
	const {durationInFrames} = useVideoConfig();

	const inP = interpolate(frame, [delay, delay + 12], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
	const outP = interpolate(frame, [durationInFrames - 10, durationInFrames], [1, 0], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	return (
		<div
			style={{
				position: 'absolute',
				left: 0,
				right: 0,
				bottom: 72,
				textAlign: 'center',
				fontFamily: FONT,
				fontSize: size,
				color: C.ink,
				opacity: inP * outP,
				transform: `translateY(${(1 - inP) * 14}px)`,
				textShadow: '0 2px 16px rgba(0,0,0,0.9)',
			}}
		>
			{split(text).map((seg, i) => (
				<span key={i} style={{color: seg.hi ? C.amber : undefined, fontWeight: seg.hi ? 700 : 500}}>
					{seg.text}
				</span>
			))}
		</div>
	);
};
