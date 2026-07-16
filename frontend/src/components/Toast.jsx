import { createContext, useContext, useState, useCallback, useRef } from 'react';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);
  const timerRef = useRef(null);

  const showToast = useCallback((msg, sub) => {
    setToast({ msg, sub });
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setToast(null), 3400);
  }, []);

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      {toast && (
        <div style={{ position: 'fixed', left: '50%', bottom: 30, zIndex: 90, transform: 'translateX(-50%)', animation: 'toastIn .28s cubic-bezier(.2,.8,.2,1)' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, background: 'var(--surface)', color: 'var(--text)', padding: '14px 20px', borderRadius: 10, borderLeft: '4px solid var(--ok-fg)', boxShadow: '0 4px 16px rgba(27,54,93,.12), 0 1px 4px rgba(27,54,93,.08)', maxWidth: 400 }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--ok-fg)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 2 }}><polyline points="20 6 9 17 4 12"/></svg>
            <div>
              <div style={{ font: '600 14px var(--ui)', color: 'var(--text)' }}>{toast.msg}</div>
              {toast.sub && <div style={{ font: '400 13px var(--ui)', color: 'var(--muted)', marginTop: 2 }}>{toast.sub}</div>}
            </div>
          </div>
        </div>
      )}
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}
