import type { Message } from './chat';

export interface AgentDefinition {
  id: string;
  name: string;
  status: string;
}

export interface AgentRun {
  id: string;
  status?: string;
  result?: string;
}

interface Reply {
  conversationId: string;
  message: Message;
}

// A caller can inject local implementations via thunk.extraArgument.
// No provider or transport is selected implicitly.
export interface StoreServices {
  agents?: {
    listAgents(): Promise<{ installed: AgentDefinition[]; available: AgentDefinition[] }>;
    executeAgent(agentId: string, task: string): Promise<{ agentId: string; run: AgentRun }>;
    installAgent(agentId: string): Promise<AgentDefinition>;
    uninstallAgent(agentId: string): Promise<string>;
  };
  chat?: {
    sendMessage(content: string, conversationId?: string): Promise<Reply>;
    streamMessage(content: string, conversationId: string | undefined, signal: AbortSignal): Promise<Reply>;
  };
}

export function requireService<K extends keyof StoreServices>(
  services: StoreServices | undefined, name: K
): NonNullable<StoreServices[K]> {
  const service = services?.[name];
  if (!service) throw new Error(`No ${name} service configured`);
  return service;
}
