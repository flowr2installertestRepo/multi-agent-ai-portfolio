const layers = {
  ui: ['Interactive presentation', 'The React console submits requests through REST, follows live events through SSE and exposes human decisions.'],
  api: ['Application boundary', 'FastAPI validates requests, applies session access rules and queues jobs. Agent execution is delegated to the worker.'],
  engine: ['Stateful orchestration', 'A separate worker runs LangGraph. Conditional routing controls retries, blocking and human approval without running agents inside the API.'],
  agents: ['Explicit agent contracts', 'Explorer plans, Developer implements and Reviewer evaluates. Pydantic validates structured results; invalid outputs block execution.'],
  adapters: ['Replaceable integrations', 'Ticket providers and agent implementations support simulated and real configurations. Git, Docker and .NET verification belong to the real execution path.'],
  state: ['Persistent workflow state', 'SQLite stores jobs, checkpoints, locks and decisions. Public Render storage is ephemeral; human-checkpoint resume is supported while state remains available.'],
  events: ['Traceable execution', 'Persisted events, logs and artifacts expose run progress. SSE delivers live updates to the console.']
};
const nodes = [...document.querySelectorAll('[data-layer]')];
for (const node of nodes) node.addEventListener('click', () => {
  for (const other of nodes) { const active = other === node; other.classList.toggle('selected', active); other.setAttribute('aria-pressed', String(active)); }
  const [title, text] = layers[node.dataset.layer];
  document.getElementById('layer-title').textContent = title;
  document.getElementById('layer-text').textContent = text;
});
