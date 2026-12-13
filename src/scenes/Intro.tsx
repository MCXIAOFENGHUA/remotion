import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, FONT} from '../config';

export type IntroProps = {
	title: string;
	subtitle: string;
};

/** 封面镜头：主标题弹入，副标题淡入，琥珀色分隔线拉长。 */
export const Intro = ({title, subtitle}: IntroProps) => {
	const frame = useCurrentFrame();
	const {fps, durationInFrames} = useVideoConfig();

	const scale = spring({frame, fps, config: {damping: 200, mass: 0.8}});
	const lineWidth = interpolate(frame, [14, 50], [0, 420], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
	const fadeOut = interpolate(frame, [durationInFrames - 12, durationInFrames], [1, 0], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	return (
		<AbsoluteFill style={{backgroundColor: C.bg, opacity: fadeOut}}>
			<AbsoluteFill
				style={{
					background: `radial-gradient(ellipse 60% 50% at 50% 45%, ${C.amber}22 0%, transparent 70%)`,
				}}
			/>
			<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
				<div
					style={{
						fontFamily: FONT,
						fontSize: 128,
						fontWeight: 900,
						letterSpacing: 10,
						color: C.ink,
						transform: `scale(${0.7 + scale * 0.3})`,
						opacity: scale,
						textShadow: `0 0 60px ${C.amber}55`,
					}}
				>
					{title}
				</div>

				<div
					style={{
						height: 4,
						width: lineWidth,
						marginTop: 36,
						borderRadius: 2,
						background: `linear-gradient(90deg, transparent, ${C.amber}, transparent)`,
					}}
				/>

				<div
					style={{
						fontFamily: FONT,
						fontSize: 54,
						marginTop: 36,
						color: C.cyan,
						letterSpacing: 4,
						opacity: interpolate(frame, [24, 46], [0, 1], {
							extrapolateLeft: 'clamp',
							extrapolateRight: 'clamp',
						}),
					}}
				>
					{subtitle}
				</div>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};
