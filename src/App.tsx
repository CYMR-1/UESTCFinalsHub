import { Navigate, Route, Routes } from 'react-router-dom';
import { TooltipProvider } from '@/components/ui';
import { PwaUpdateToast, ToastProvider } from '@/components/shell';
import { PortalHome } from '@/pages/PortalHome';
import { SubjectWorkbench } from '@/pages/SubjectWorkbench';

/**
 * 应用根路由与全局壳层上下文
 * 说明：MotionConfig / ThemeProvider / ProgressProvider / HashRouter 已在 `src/main.tsx` 挂载。
 */
export function App() {
  return (
    <TooltipProvider delayDuration={250} skipDelayDuration={300}>
      <ToastProvider>
        <Routes>
          <Route path="/" element={<PortalHome />} />
          <Route path="/subject/:subjectId" element={<SubjectWorkbench />} />
          <Route path="/subject/:subjectId/:tab" element={<SubjectWorkbench />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <PwaUpdateToast />
      </ToastProvider>
    </TooltipProvider>
  );
}

export default App;
