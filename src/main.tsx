import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { registerSW } from 'virtual:pwa-register';
import 'katex/dist/katex.min.css';
import '@/styles/index.css';
import { ThemeProvider } from '@/lib/theme';
import { ProgressProvider } from '@/storage/progress';
import {
  notifyPwaOfflineReady,
  notifyPwaUpdate,
} from '@/components/shell/PwaUpdateToast';
import { App } from '@/App';

const rootEl = document.getElementById('root');
if (!rootEl) {
  throw new Error('未找到挂载节点 #root');
}

createRoot(rootEl).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <ProgressProvider>
          <HashRouter>
            <App />
          </HashRouter>
        </ProgressProvider>
      </ThemeProvider>
    </MotionConfig>
  </StrictMode>,
);

// 接通 vite-plugin-pwa 的 prompt 模式：由 SW 更新/离线就绪事件驱动全局提示条
if (import.meta.env.PROD) {
  const updateSW = registerSW({
    immediate: true,
    onNeedRefresh() {
      notifyPwaUpdate(() => updateSW(true));
    },
    onOfflineReady() {
      notifyPwaOfflineReady();
    },
  });
}
