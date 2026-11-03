'use client';

import React, { createContext, useContext, useState, useCallback, useRef } from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export type ToastType = 'success' | 'error' | 'info';

export interface ToastItem {
  id: string;
  type: ToastType;
  title?: string;
  message: string;
  duration?: number;
}

interface ToastContextType {
  toasts: ToastItem[];
  showToast: (options: { message: string; title?: string; type?: ToastType; duration?: number }) => void;
  hideToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const timersRef = useRef<Map<string, NodeJS.Timeout>>(new Map());

  const hideToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
    const timer = timersRef.current.get(id);
    if (timer) {
      clearTimeout(timer);
      timersRef.current.delete(id);
    }
  }, []);

  const showToast = useCallback(
    ({
      message,
      title,
      type = 'success',
      duration = 3000,
    }: {
      message: string;
      title?: string;
      type?: ToastType;
      duration?: number;
    }) => {
      const id = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
      const newToast: ToastItem = { id, type, title, message, duration };

      // Keep up to 3 active toasts
      setToasts((prev) => [...prev.slice(-2), newToast]);

      if (duration > 0) {
        const timer = setTimeout(() => {
          hideToast(id);
        }, duration);
        timersRef.current.set(id, timer);
      }
    },
    [hideToast]
  );

  return (
    <ToastContext.Provider value={{ toasts, showToast, hideToast }}>
      {children}
      <ToasterContainer toasts={toasts} onDismiss={hideToast} />
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}

function ToasterContainer({
  toasts,
  onDismiss,
}: {
  toasts: ToastItem[];
  onDismiss: (id: string) => void;
}) {
  if (toasts.length === 0) return null;

  return (
    <div
      role="region"
      aria-label="Notifications"
      className="fixed top-20 sm:top-24 end-4 sm:end-8 z-[9999] flex flex-col gap-3 pointer-events-none max-w-sm w-[calc(100vw-2rem)] sm:w-[400px]"
    >
      {toasts.map((toast) => (
        <ToastCard key={toast.id} toast={toast} onDismiss={() => onDismiss(toast.id)} />
      ))}
    </div>
  );
}

function ToastCard({
  toast,
  onDismiss,
}: {
  toast: ToastItem;
  onDismiss: () => void;
}) {
  const duration = toast.duration ?? 3000;

  const isSuccess = toast.type === 'success';
  const isError = toast.type === 'error';

  return (
    <div
      role="alert"
      className={`pointer-events-auto relative overflow-hidden rounded-2xl p-4 sm:p-4.5 shadow-[0_14px_45px_rgba(0,0,0,0.28)] border backdrop-blur-xl transition-all duration-300 animate-in fade-in slide-in-from-top-4 ${
        isSuccess
          ? 'bg-surface-container-lowest/95 dark:bg-surface-container/95 border-emerald-500/40 text-on-surface'
          : isError
          ? 'bg-surface-container-lowest/95 dark:bg-surface-container/95 border-rose-500/40 text-on-surface'
          : 'bg-surface-container-lowest/95 dark:bg-surface-container/95 border-secondary/40 text-on-surface'
      }`}
    >
      <div className="flex items-start gap-3">
        {/* Icon */}
        <div
          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
            isSuccess
              ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
              : isError
              ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
              : 'bg-secondary/15 text-secondary'
          }`}
        >
          {isSuccess && <CheckCircle2 className="w-5 h-5" />}
          {isError && <AlertCircle className="w-5 h-5" />}
          {!isSuccess && !isError && <Info className="w-5 h-5" />}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0 space-y-0.5 text-start">
          {toast.title && (
            <h5 className="font-headline-sm font-bold text-sm sm:text-base text-on-surface leading-snug">
              {toast.title}
            </h5>
          )}
          <p className="font-body-sm text-xs sm:text-sm text-tertiary leading-relaxed">
            {toast.message}
          </p>
        </div>

        {/* Dismiss Button */}
        <button
          type="button"
          onClick={onDismiss}
          className="p-1 rounded-lg text-tertiary hover:text-on-surface hover:bg-surface-container-high transition-colors shrink-0 cursor-pointer"
          aria-label="Close notification"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Progress countdown bar */}
      {duration > 0 && (
        <div className="absolute bottom-0 inset-x-0 h-1 bg-black/5 dark:bg-white/5 overflow-hidden">
          <div
            className={`h-full origin-left rtl:origin-right ${
              isSuccess ? 'bg-emerald-500' : isError ? 'bg-rose-500' : 'bg-secondary'
            }`}
            style={{
              animation: `toastProgress ${duration}ms linear forwards`,
            }}
          />
        </div>
      )}
    </div>
  );
}
