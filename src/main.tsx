import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import 'katex/dist/katex.min.css';
import '@/styles/index.css';
import { ThemeProvider } from '@/lib/theme';
import { ProgressProvider } from '@/storage/progress';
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
