const LOG_API = "http://20.207.122.201/evaluation-service/logs";

async function Log(stack, level, packageName, message) {
  try {
    const res = await fetch(LOG_API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ stack, level, package: packageName, message }),
    });
    return res.ok ? await res.json() : null;
  } catch (e) {
    console.error("[Log] Error:", e);
    return null;
  }
}

function logInfo(p, m) { return Log("backend", "info", p, m); }
function logError(p, m) { return Log("backend", "error", p, m); }

export { Log, logInfo, logError };
export default Log;