export function renderErrorPage(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Server Error</title>
<style>
  body { font-family: system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, sans-serif; margin:0; display:flex; align-items:center; justify-content:center; min-height:100vh; background:#0f172a; color:#e2e8f0; }
  .box { text-align:center; max-width:420px; padding:24px; }
  h1 { font-size:2rem; margin-bottom:8px; }
  p  { color:#94a3b8; margin-bottom:24px; }
  .actions { display:flex; gap:12px; justify-content:center; flex-wrap:wrap; }
  button { padding:10px 18px; border:none; border-radius:6px; cursor:pointer; font-size:1rem; }
  .primary { background:#3b82f6; color:#fff; }
  .secondary { background:#1e293b; color:#e2e8f0; }
</style>
</head>
<body>
<div class="box">
  <h1>Something went wrong</h1>
  <p>The application encountered an unexpected error. Please try again.</p>
  <div class="actions">
    <button class="primary" onclick="location.reload()">Refresh</button>
    <button class="secondary" onclick="location.href='/'">Go home</button>
  </div>
</div>
</body>
</html>`;
}
