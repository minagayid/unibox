import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { expect, it, vi } from 'vitest';
import { App } from './App';

it('checks the local service and recovers from a failed request', async () => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
  const request = vi.fn()
    .mockRejectedValueOnce(new Error('offline'))
    .mockResolvedValueOnce({ ok: true, json: async () => ({ status: 'ok' }) });
  vi.stubGlobal('fetch', request);
  const container = document.createElement('div');
  const root = createRoot(container);
  const status = () => container.querySelector('[role="status"]')?.textContent;
  try {
    await act(async () => { root.render(<App />); });
    expect(status()).toBe('Ready to test');
    const check = container.querySelector('button')!;
    await act(async () => { check.click(); });
    expect(status()).toMatch(/Unavailable/);
    await act(async () => { check.click(); });
    expect(status()).toBe('Connected · status ok');
    expect(request).toHaveBeenCalledTimes(2);
    expect(request).toHaveBeenCalledWith('/health', expect.objectContaining({ cache: 'no-store' }));
  } finally {
    await act(async () => { root.unmount(); });
    vi.unstubAllGlobals();
  }
});
