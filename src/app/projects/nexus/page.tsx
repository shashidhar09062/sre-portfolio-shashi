import type { Metadata } from 'next';
import NexusExperience from '@/components/architecture/NexusExperience';

export const metadata: Metadata = {
  title: 'NEXUS — Cloud Reliability & Observability Platform | Shashidhar Biradar',
  description:
    'Explore NEXUS — Cloud Reliability & Observability Platform, an interactive architecture simulation in development: application, container platform, CI/CD, monitoring, logging, alerting and human-approved incident recovery.',
};

export default function NexusPage() {
  return <NexusExperience />;
}
