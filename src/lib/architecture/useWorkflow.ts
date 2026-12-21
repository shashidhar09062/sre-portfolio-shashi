'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { Scenario } from './types';

export type WorkflowStatus = 'idle' | 'playing' | 'paused' | 'done' | 'awaiting-approval';

export function useWorkflow(scenario: Scenario) {
  const steps = scenario.steps;
  const total = Math.max(1, steps.length);
  const [stepIndex, setStepIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [approved, setApproved] = useState(false);

  const step = steps[Math.min(stepIndex, steps.length - 1)];
  const awaitingApproval = Boolean(step?.requiresApproval) && !approved;

  // Reset when the scenario changes.
  useEffect(() => {
    setStepIndex(0);
    setProgress(0);
    setPlaying(false);
    setApproved(false);
  }, [scenario.id]);

  // Pause playback whenever we land on a step that needs human approval.
  useEffect(() => {
    if (awaitingApproval) {
      setPlaying(false);
    }
  }, [awaitingApproval, stepIndex]);

  // Deterministic progress clock for the current step.
  const raf = useRef<number | null>(null);
  const lastTs = useRef<number | null>(null);
  useEffect(() => {
    if (!playing || awaitingApproval) {
      lastTs.current = null;
      return;
    }
    const duration = Math.max(600, step?.duration ?? (scenario.id === 'trio' ? 2600 : 2600));
    const tick = (ts: number) => {
      if (lastTs.current === null) lastTs.current = ts;
      const dt = ts - lastTs.current;
      lastTs.current = ts;
      setProgress((prev) => {
        const next = prev + dt / duration;
        if (next >= 1) {
          setStepIndex((idx) => {
            if (idx >= steps.length - 1) {
              setPlaying(false);
              return idx;
            }
            return idx + 1;
          });
          return 0;
        }
        return next;
      });
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => {
      if (raf.current !== null) cancelAnimationFrame(raf.current);
      lastTs.current = null;
    };
  }, [playing, awaitingApproval, step, scenario.id, steps.length]);

  const play = useCallback(() => {
    if (awaitingApproval) return;
    if (stepIndex >= steps.length - 1 && progress >= 0.98) {
      // Restart from the beginning when pressing play at the end.
      setStepIndex(0);
      setProgress(0);
    }
    setPlaying(true);
  }, [awaitingApproval, progress, stepIndex, steps.length]);

  const pause = useCallback(() => setPlaying(false), []);

  const replay = useCallback(() => {
    setApproved(false);
    setStepIndex(0);
    setProgress(0);
    setPlaying(true);
  }, []);

  const reset = useCallback(() => {
    setApproved(false);
    setStepIndex(0);
    setProgress(0);
    setPlaying(false);
  }, []);

  const next = useCallback(() => {
    if (awaitingApproval) return;
    setStepIndex((idx) => {
      if (idx >= steps.length - 1) {
        setPlaying(false);
        return idx;
      }
      setProgress(0);
      return idx + 1;
    });
  }, [awaitingApproval, steps.length]);

  const prev = useCallback(() => {
    setPlaying(false);
    setStepIndex((idx) => Math.max(0, idx - 1));
    setProgress(0);
  }, []);

  const goToStep = useCallback(
    (idx: number) => {
      setPlaying(false);
      setStepIndex(Math.max(0, Math.min(steps.length - 1, idx)));
      setProgress(0);
    },
    [steps.length],
  );

  const approve = useCallback(() => {
    if (!awaitingApproval) return;
    setApproved(true);
    setStepIndex((idx) => {
      if (idx >= steps.length - 1) {
        setPlaying(false);
        return idx;
      }
      setProgress(0);
      return idx + 1;
    });
    setPlaying(true);
  }, [awaitingApproval, steps.length]);

  const atEnd = stepIndex >= steps.length - 1 && progress >= 0.98;

  const status: WorkflowStatus = awaitingApproval
    ? 'awaiting-approval'
    : playing
      ? 'playing'
      : atEnd
        ? 'done'
        : stepIndex === 0 && progress === 0
          ? 'idle'
          : 'paused';

  const overall = useMemo(() => {
    const p = awaitingApproval ? 0 : Math.min(1, progress);
    return Math.min(1, Math.max(0, (stepIndex + p) / total));
  }, [awaitingApproval, progress, stepIndex, total]);

  return {
    stepIndex: Math.min(stepIndex, steps.length - 1),
    step,
    stepCount: steps.length,
    progress: awaitingApproval ? 0 : progress,
    overall,
    playing,
    status,
    awaitingApproval,
    approved,
    atEnd,
    play,
    pause,
    replay,
    reset,
    next,
    prev,
    goToStep,
    approve,
  };
}
