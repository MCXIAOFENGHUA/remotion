import {Config} from '@remotion/cli/config';

// CI 机器没有显卡，软件渲染（swangle）最稳。
// 并发故意不在这里写死：在命令行传 --concurrency，CI 上按核数动态取值。
Config.setChromiumOpenGlRenderer('swangle');
