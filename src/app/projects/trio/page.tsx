import type { Metadata } from 'next';
import TrioExperience from '@/components/architecture/TrioExperience';

export const metadata: Metadata = {
  title: 'TRIO — Personal AI Agent | Shashidhar Biradar',
  description:
    'Explore TRIO — Personal AI Agent through an interactive 3D AI processing facility: chat interface, FastAPI gateway, agent orchestrator, Ollama inference, Qwen2.5-Coder, memory, tools and streaming response pathway.',
};

export default function TrioPage() {
  return <TrioExperience />;
}
