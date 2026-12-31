'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

export type CopyStatus = 'idle' | 'copied' | 'failed';

export interface UseCopyToClipboardOptions {
  resetDelayMs?: number;
}

export interface UseCopyToClipboardReturn {
  status: CopyStatus;
  copied: boolean;
  copy: (value: string) => Promise<boolean>;
  reset: () => void;
}

const copyWithFallback = async (value: string): Promise<boolean> => {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(value);
      return true;
    }
    const textArea = document.createElement('textarea');
    textArea.value = value;
    textArea.setAttribute('readonly', '');
    textArea.style.position = 'fixed';
    textArea.style.left = '-9999px';
    document.body.appendChild(textArea);
    textArea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textArea);
    return ok;
  } catch {
    return false;
  }
};

export const useCopyToClipboard = ({
  resetDelayMs = 2600,
}: UseCopyToClipboardOptions = {}): UseCopyToClipboardReturn => {
  const [status, setStatus] = useState<CopyStatus>('idle');
  const timerRef = useRef<number | null>(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const reset = useCallback(() => {
    clearTimer();
    setStatus('idle');
  }, [clearTimer]);

  const copy = useCallback(
    async (value: string): Promise<boolean> => {
      clearTimer();
      const ok = await copyWithFallback(value);
      setStatus(ok ? 'copied' : 'failed');
      timerRef.current = window.setTimeout(() => {
        setStatus('idle');
        timerRef.current = null;
      }, resetDelayMs);
      return ok;
    },
    [clearTimer, resetDelayMs],
  );

  useEffect(() => clearTimer, [clearTimer]);

  return {
    status,
    copied: status === 'copied',
    copy,
    reset,
  };
};
