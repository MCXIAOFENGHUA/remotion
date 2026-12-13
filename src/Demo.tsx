import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';

/**
 * 最小可验证的镜头：不依赖任何外部素材和字体，
 * 只要 CI 能出片，画面就一定是这个样子的。
 */
export const Demo = () => {
	const frame = useCurrentFrame();
	const {width, height, fps, durationInFrames} = useVideoConfig();

	// 开头 20 帧淡入并放大
	const appear = interpolate(frame, [0, 20], [0, 1], {extrapolateRight: 'clamp'});
	// 底部进度条
	const progress = interpolate(frame, [0, durationInFrames - 1], [0, 100], {extrapolateRight: 'clamp'});
	// 文字轻微呼吸
	const pulse = 1 + 0.05 * Math.sin(frame / 5);

	return (
		<AbsoluteFill style={{backgroundColor: '#0d1117', alignItems: 'center', justifyContent: 'center'}}>
			<svg width={width} height={height} style={{position: 'absolute'}}>
				{[0, 1, 2].map((i) => (
					<circle
						key={i}
						cx={width / 2}
						cy={height / 2}
						r={120 + i * 62}
						fill="none"
						stroke="#58a6ff"
						strokeOpacity={0.5 - i * 0.14}
						strokeWidth={2}
						strokeDasharray={`${80 + i * 46} ${120 - i * 18}`}
						transform={`rotate(${frame * (i % 2 === 0 ? 1.4 : -1.1)} ${width / 2} ${height / 2})`}
					/>
				))}
			</svg>

			<div
				style={{
					fontFamily: 'sans-serif',
					fontSize: 92,
					fontWeight: 800,
					letterSpacing: 8,
					color: '#58a6ff',
					opacity: appear,
					transform: `scale(${appear * pulse})`,
				}}
			>
				RENDER OK
			</div>
			<div style={{fontFamily: 'sans-serif', fontSize: 28, marginTop: 16, color: '#8b949e', opacity: appear}}>
				{width}×{height} · {fps}fps · {durationInFrames} frames
			</div>
			<div
				style={{
					fontFamily: 'sans-serif',
					fontSize: 24,
					marginTop: 8,
					color: '#3fb950',
					fontVariantNumeric: 'tabular-nums',
					opacity: appear,
				}}
			>
				frame {frame} / {durationInFrames - 1}
			</div>

			<div
				style={{
					position: 'absolute',
					left: 0,
					bottom: 0,
					height: 12,
					width: `${progress}%`,
					background: 'linear-gradient(90deg, #1f6feb, #3fb950)',
				}}
			/>
		</AbsoluteFill>
	);
};
