const targetUrl = process.env.SMOKE_URL || 'http://127.0.0.1:3000/health';

async function runSmoke() {
  try {
    const res = await fetch(targetUrl);
    if (!res.ok) {
      console.error(`SMOKE FAILED: HTTP ${res.status}`);
      process.exit(1);
    }
    const data = await res.json();
    if (data.status !== 'healthy') {
      console.error('SMOKE FAILED: estado inesperado', data);
      process.exit(1);
    }
    console.log(`SMOKE PASSED: ${targetUrl} ->`, data);
  } catch (err) {
    console.error('SMOKE FAILED:', err.message);
    process.exit(1);
  }
}

runSmoke();
