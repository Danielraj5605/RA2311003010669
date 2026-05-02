/**
 * Log level enum - only allowed values for logging
 */
export type LogLevel = "debug" | "info" | "warn" | "error" | "fatal";

/**
 * Stack enum - indicates which part of the application
 */
export type Stack = "backend" | "frontend";

/**
 * Backend package types
 */
export type BackendPackage =
  | "cache"
  | "controller"
  | "cron_job"
  | "db"
  | "domain"
  | "handler"
  | "repository"
  | "route"
  | "service";

/**
 * Frontend package types
 */
export type FrontendPackage = "api" | "component" | "hook" | "page" | "state" | "style";

/**
 * Shared package types available to both backend and frontend
 */
export type SharedPackage = "auth" | "config" | "middleware" | "utils";

/**
 * All possible package types
 */
export type Package = BackendPackage | FrontendPackage | SharedPackage;

/**
 * Log API request payload
 */
export interface LogPayload {
  stack: Stack;
  level: LogLevel;
  package: Package;
  message: string;
}

/**
 * Log API response
 */
export interface LogResponse {
  logID: string;
  message: string;
}

/**
 * Log function signature
 */
export interface LogFunction {
  (stack: Stack, level: LogLevel, package: Package, message: string): Promise<LogResponse | null>;
}