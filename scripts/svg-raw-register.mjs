import { register } from 'node:module';

// 注册 .svg?raw 自定义加载钩子，使 Node tsx 校验脚本与 Vite 行为保持一致
register('./svg-raw-loader.mjs', import.meta.url);
