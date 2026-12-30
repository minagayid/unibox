import { configureStore } from '@reduxjs/toolkit';
import { expect, it, vi } from 'vitest';
import agents, { loadAgents, uninstallAgent } from './agents';
import chat, { sendMessage } from './chat';
import type { StoreServices } from './services';

function makeStore(extraArgument: StoreServices) {
  return configureStore({
    reducer: { agents, chat },
    middleware: (defaults) => defaults({ thunk: { extraArgument } }),
  });
}

it('fails closed when services are missing', async () => {
  const store = makeStore({});
  await store.dispatch(sendMessage({ content: 'test' }));
  await store.dispatch(uninstallAgent('test'));
  expect(store.getState().chat.error).toBe('No chat service configured');
  expect(store.getState().agents.error).toBe('No agents service configured');
  expect(store.getState().chat.isStreaming).toBe(false);
});

it('loads and removes a local fixture via injected services', async () => {
  const entry = { id: '1', name: 'fixture', status: 'idle' };
  const store = makeStore({ agents: {
    listAgents: async () => ({ installed: [entry], available: [] }),
    executeAgent: vi.fn(),
    installAgent: vi.fn(),
    uninstallAgent: async (id) => id,
  } });
  await store.dispatch(loadAgents());
  expect(store.getState().agents.installedAgents.ids).toEqual(['1']);
  await store.dispatch(uninstallAgent('1'));
  expect(store.getState().agents.installedAgents.ids).toEqual([]);
});
