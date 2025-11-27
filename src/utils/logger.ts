// src/utils/logger.ts

enum LogLevel {
  INFO = 'INFO',
  WARN = 'WARN',
  ERROR = 'ERROR',
  DEBUG = 'DEBUG',
}

const log = (level: LogLevel, message: string, ...args: any[]) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] [${level}] ${message}`, ...args);
};

export const info = (message: string, ...args: any[]) =>
  log(LogLevel.INFO, message, ...args);

export const warn = (message: string, ...args: any[]) =>
  log(LogLevel.WARN, message, ...args);

export const error = (message: string, ...args: any[]) =>
  log(LogLevel.ERROR, message, ...args);

export const debug = (message: string, ...args: any[]) =>
  log(LogLevel.DEBUG, message, ...args);

export const handleError = (error: Error, message: string = 'An unexpected error occurred.') => {
  log(LogLevel.ERROR, `${message} Error: ${error.message}`, error);
  // In a real application, you might also send this to an error tracking service
};
