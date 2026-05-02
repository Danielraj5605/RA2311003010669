import { LogFunction, LogPayload, LogResponse, LogLevel, Stack, Package } from "./types";

const LOG_API_URL = "http://20.207.122.201/evaluation-service/logs";

/**
 * Sends a log entry to the centralized logging API.
 *
 * @param stack - Either "backend" or "frontend"
 * @param level - Log level: debug, info, warn, error, fatal
 * @param packageName - The package/module category
 * @param message - The log message content
 * @returns Promise resolving to LogResponse or null on failure
 */
export const Log: LogFunction = async (
  stack: Stack,
  level: LogLevel,
  packageName: Package,
  message: string
): Promise<LogResponse | null> => {
  try {
    const payload: LogPayload = {
      stack,
      level,
      package: packageName,
      message,
    };

    const response = await fetch(LOG_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      console.error(`[Log] API error: ${response.status} ${response.statusText}`);
      return null;
    }

    const result: LogResponse = await response.json();
    return result;
  } catch (error) {
    // Log failure should not throw - just console error
    console.error(`[Log] Failed to send log:`, error);
    return null;
  }
};

/**
 * Convenience function for logging debug level messages
 */
export const logDebug = (packageName: Package, message: string): Promise<ReturnType<Log>> =>
  Log("backend", "debug", packageName, message);

/**
 * Convenience function for logging info level messages
 */
export const logInfo = (packageName: Package, message: string): Promise<ReturnType<Log>> =>
  Log("backend", "info", packageName, message);

/**
 * Convenience function for logging warn level messages
 */
export const logWarn = (packageName: Package, message: string): Promise<ReturnType<Log>> =>
  Log("backend", "warn", packageName, message);

/**
 * Convenience function for logging error level messages
 */
export const logError = (packageName: Package, message: string): Promise<ReturnType<Log>> =>
  Log("backend", "error", packageName, message);

/**
 * Convenience function for logging fatal level messages
 */
export const logFatal = (packageName: Package, message: string): Promise<ReturnType<Log>> =>
  Log("backend", "fatal", packageName, message);

export default Log;