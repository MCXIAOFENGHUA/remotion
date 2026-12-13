import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Caption} from '../components/Caption';
import {FadeIn} from '../components/FadeIn';
import {C, FONT} from '../config';

export type BulletsProps = {
	heading: string;
	items: string[];
	caption?: string;
};

/** 要点镜头：标题 + 逐条出现的条目，每条隔 45 帧。 */
export const Bullets = ({heading, items, caption}: BulletsProps) => {
	const frame = useCurrentFrame();

	return (
		<AbsoluteFill style={{backgroundColor: C.bg, padding: '140px 160px'}}>
			<FadeIn delay={0} translateY={-20}>
				<div
					style={{
						fontFamily: FONT,
						fontSize: 76,
						fontWeight: 800,
						color: C.ink,
						letterSpacing: 2,
					}}
				>
					{heading}
				</div>
			</FadeIn>

			<div style={{marginTop: 90, display: 'flex', flexDirection: 'column', gap: 56}}>
				{items.map((item, i) => {
					const delay = 24 + i * 45;
					return (
						<FadeIn key={i} delay={delay} translateY={30}>
							<div style={{display: 'flex', alignItems: 'center', gap: 40}}>
								<div
									style={{
										fontFamily: FONT,
										fontSize: 34,
										fontWeight: 700,
										color: C.bg,
										background: C.amber,
										width: 72,
										height: 72,
										borderRadius: '50%',
										display: 'flex',
										alignItems: 'center',
										justifyContent: 'center',
									}}
								>
									{String(i + 1).padStart(2, '0')}
								</div>
								<div style={{fontFamily: FONT, fontSize: 58, color: C.ink, lineHeight: 1.3}}>
									{item}
								</div>
							</div>
						</FadeIn>
					);
				})}
			</div>

			{caption ? <Caption text={caption} delay={40} /> : null}
			<div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 8, background: C.amber, opacity: 0.7}} data-frame={frame} />
		</AbsoluteFill>
	);
};
