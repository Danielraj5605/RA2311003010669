const LOG_API = "http://20.207.122.201/evaluation-service/logs";
export const Log = (stack, level, pkg, msg) => fetch(LOG_API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ stack, level, package: pkg, message: msg }) }).then(r => r.json()).catch(() => null);
export const logInfo = (p, m) => Log("frontend", "info", p, m);
export const logError = (p, m) => Log("frontend", "error", p, m);