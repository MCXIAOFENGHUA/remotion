import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './config';
import {Demo} from './Demo';
import {Bullets} from './scenes/Bullets';
import {Intro} from './scenes/Intro';

/**
 * 所有镜头都在这里注册。
 * id 就是渲染时传的 composition 名。
 * durationInFrames 按秒 × FPS 写，好算。
 */
const Root = () => (
	<>
		{/* 封面：10 秒 */}
		<Composition
			id="Intro"
			component={Intro}
			width={W}
			height={H}
			fps={FPS}
			durationInFrames={10 * FPS}
			defaultProps={{
				title: '人类的发展',
				subtitle: '本质是烧开水',
			}}
		/>

		{/* 要点：14 秒 */}
		<Composition
			id="Bullets"
			component={Bullets}
			width={W}
			height={H}
			fps={FPS}
			durationInFrames={14 * FPS}
			defaultProps={{
				heading: '三个反直觉的事实',
				items: ['水烧开时，蒸汽体积胀大 1600 倍', '两万年前的陶罐已经在烧水', '现代电厂本质上还是在烧开水'],
				caption: '把水换成[蒸汽]，才有了汽轮机',
			}}
		/>

		{/* 自检：不依赖任何素材，用来验证云端能不能出片 */}
		<Composition
			id="Demo"
			component={Demo}
			width={1280}
			height={720}
			fps={FPS}
			durationInFrames={5 * FPS}
		/>
	</>
);

registerRoot(Root);
