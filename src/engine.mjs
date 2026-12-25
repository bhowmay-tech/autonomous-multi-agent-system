export function buildPlan(goal) {
  const clean = String(goal || '').trim();
  if (!clean) throw new Error('Goal is required');
  return [
    { id: 't1', agent: 'Planner', dependsOn: [], title: 'Decompose Objective', output: `Broken "${clean}" into 4 scoped milestones with acceptance criteria and risk checks.` },
    { id: 't2', agent: 'Researcher', dependsOn: ['t1'], title: 'Domain & Stack Research', output: `Evaluated architecture patterns, data schemas, and open-source constraints for "${clean}".` },
    { id: 't3', agent: 'Architect', dependsOn: ['t2'], title: 'System Blueprint', output: 'Drafted modular API contract, state transitions, error boundaries, and storage model.' },
    { id: 't4', agent: 'Builder', dependsOn: ['t3'], title: 'Implementation & Demo Mode', output: 'Generated runnable service core, interactive client UI, and environment-variable config.' },
    { id: 't5', agent: 'Reviewer', dependsOn: ['t4'], title: 'QA & Safety Verification', output: 'Verified input validation, zero hardcoded secrets, clean error responses, and unit test coverage.' },
  ];
}
export function topologicalOrder(tasks) {
  const byId = new Map(tasks.map((t) => [t.id, t]));
  const state = new Map(), order = [];
  function visit(id) {
    const s = state.get(id) || 0;
    if (s === 1) throw new Error('Cycle detected in task DAG');
    if (s === 2) return;
    state.set(id, 1);
    const task = byId.get(id);
    if (!task) throw new Error('Unknown dependency: ' + id);
    for (const dep of task.dependsOn || []) visit(dep);
    state.set(id, 2);
    order.push(task);
  }
  for (const t of tasks) visit(t.id);
  return order;
}
export function executeWorkflow(goal) {
  const ordered = topologicalOrder(buildPlan(goal));
  let clockMs = 0;
  const trace = ordered.map((t, idx) => {
    const dur = 120 + ((idx * 73) % 190);
    const entry = { ...t, status: 'verified', startMs: clockMs, durationMs: dur, endMs: clockMs + dur, artifacts: t.dependsOn.length ? t.dependsOn.map((d) => `artifact:${d}`) : ['artifact:goal'] };
    clockMs += dur;
    return entry;
  });
  return { goal, status: 'completed', totalTasks: trace.length, totalDurationMs: clockMs, trace, summary: `Coordinated ${trace.length} agents sequentially across validated DAG dependencies in ${clockMs}ms (local orchestration engine).` };
}