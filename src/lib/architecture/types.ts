export type Vec3 = [number, number, number];

export type NodeState = 'idle' | 'active' | 'done' | 'ok' | 'warn' | 'error';
export type EdgeState = 'idle' | 'active' | 'done' | 'error';

export type ArchNode = {
  id: string;
  /** Short label shown on the map overlay. */
  label: string;
  /** Full component name shown in the inspector and component list. */
  name: string;
  category: string;
  layer?: string;
  /** Ground-plane position [x, z]. */
  position: [number, number];
  description: string;
  technologies: string[];
  status?: string;
  /** Invisible hit box [w, h, d] used for pointer selection. */
  hit?: [number, number, number];
  /** Screen-space nudge for the HTML label, in px. */
  labelNudge?: [number, number];
  /** Where to anchor the label relative to the node. */
  labelPos?: 'top' | 'bottom';
  /** World height used for the label anchor (top labels default to 3.1). */
  labelY?: number;
  /** Selection halo radius. */
  haloRadius?: number;
};

export type ArchConnection = {
  id: string;
  from: string;
  to: string;
  label?: string;
  /** Extra waypoints between source and target. */
  via?: Vec3[];
  /** Arc lift for auto-routed connections. */
  lift?: number;
  /** Sideways bend for auto-routed connections. */
  bend?: number;
  /** Height of the source/target port above the ground. */
  portY?: number;
};

export type MetricTone = 'neutral' | 'ok' | 'active' | 'warn' | 'error';
export type MetricItem = { label: string; value: string; tone?: MetricTone };

export type LogEntry = {
  step: number;
  level: 'info' | 'warn' | 'error';
  source: string;
  message: string;
};

export type AlertState = 'pending' | 'firing' | 'resolved';
export type AlertEntry = {
  step: number;
  name: string;
  state: AlertState;
  severity: 'info' | 'warning' | 'critical';
  source: string;
  note: string;
};

export type IncidentReport = {
  title: string;
  status: string;
  summary: string;
  evidence: string[];
  probableCauses: string[];
  recommendation?: string;
};

export type WorkflowStep = {
  id: string;
  title: string;
  description: string;
  /** Timeline event line. */
  event: string;
  active?: string[];
  activeEdges?: string[];
  /** Explicit node state overrides (persist into later steps until changed). */
  states?: Record<string, NodeState>;
  /** Explicit connection state overrides (persist into later steps until changed). */
  edgeStates?: Record<string, EdgeState>;
  duration?: number;
  /** Playback pauses on this step until the visitor explicitly approves. */
  requiresApproval?: boolean;
  telemetry?: MetricItem[];
  report?: IncidentReport;
};

export type Scenario = {
  id: string;
  name: string;
  short: string;
  summary: string;
  steps: WorkflowStep[];
  logs?: LogEntry[];
  alerts?: AlertEntry[];
};

export type ArchDistrict = {
  id: string;
  label: string;
  center: [number, number];
  size: [number, number];
  /** World anchor for the district label overlay. */
  labelAnchor?: Vec3;
  /** Region tint drawn on the floor. */
  tone?: 'steel' | 'copper' | 'ok' | 'error';
};

export type ArchLayer = {
  id: string;
  label: string;
  description: string;
};

export type CameraConfig = {
  fitWidth: number;
  fitHeight: number;
  compactFitWidth: number;
  compactFitHeight: number;
  lookY: number;
};

export type ProjectConfig = {
  id: string;
  name: string;
  nodes: ArchNode[];
  connections: ArchConnection[];
  districts: ArchDistrict[];
  scenarios: Scenario[];
  layers?: ArchLayer[];
  camera: CameraConfig;
  /** Optional large base slab under the whole world. */
  base?: { center: [number, number]; size: [number, number] };
  ariaLabel: string;
};

export type ComputedStates = {
  nodeStates: Record<string, NodeState>;
  edgeStates: Record<string, EdgeState>;
};

export function computeStates(
  config: ProjectConfig,
  scenario: Scenario,
  stepIndex: number,
): ComputedStates {
  const nodeStates: Record<string, NodeState> = {};
  const edgeStates: Record<string, EdgeState> = {};
  config.nodes.forEach((n) => (nodeStates[n.id] = 'idle'));
  config.connections.forEach((c) => (edgeStates[c.id] = 'idle'));

  const last = Math.max(0, Math.min(stepIndex, scenario.steps.length - 1));

  for (let i = 0; i <= last; i++) {
    const step = scenario.steps[i];
    (step.active ?? []).forEach((id) => {
      if (nodeStates[id] !== undefined) nodeStates[id] = 'active';
    });
    Object.entries(step.states ?? {}).forEach(([id, state]) => {
      if (nodeStates[id] !== undefined) nodeStates[id] = state;
    });
    (step.activeEdges ?? []).forEach((id) => {
      if (edgeStates[id] !== undefined) edgeStates[id] = 'active';
    });
    Object.entries(step.edgeStates ?? {}).forEach(([id, state]) => {
      if (edgeStates[id] !== undefined) edgeStates[id] = state;
    });

    if (i < last) {
      (step.active ?? []).forEach((id) => {
        if (nodeStates[id] === 'active') nodeStates[id] = 'done';
      });
      (step.activeEdges ?? []).forEach((id) => {
        if (edgeStates[id] === 'active') edgeStates[id] = 'done';
      });
    }
  }

  return { nodeStates, edgeStates };
}

export const STATE_COLORS: Record<NodeState, string> = {
  idle: '#556067',
  done: '#C07A55',
  active: '#FF8655',
  ok: '#8FB7A0',
  warn: '#E97845',
  error: '#E0523C',
};

export const EDGE_COLORS: Record<EdgeState, string> = {
  idle: '#4A545B',
  done: '#A56B4D',
  active: '#FF8655',
  error: '#E0523C',
};
