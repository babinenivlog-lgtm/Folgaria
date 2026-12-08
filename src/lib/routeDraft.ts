import type { LiftWait, RouteSummary, SkillLevel } from '@/lib/routeCalculator';

export interface RouteDraft {
  steps: RouteSummary['steps'];
  summary: RouteSummary;
  skill: SkillLevel;
  wait: LiftWait;
}
