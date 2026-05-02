const LOG_API_URL = "http://20.207.122.201/evaluation-service/logs";

async function Log(stack, level, packageName, message) {
  try {
    const response = await fetch(LOG_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ stack, level, package: packageName, message }),
    });
    return response.ok ? await response.json() : null;
  } catch (error) {
    console.error("[Log] Failed:", error);
    return null;
  }
}

export { Log, logInfo: (p, m) => Log("frontend", "info", p, m), logError: (p, m) => Log("frontend", "error", p, m) };
export default Log;