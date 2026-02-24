import pino from 'pino';

// Always log to stderr to avoid interfering with stdio MCP transport on stdout
const isDevelopment = process.env.NODE_ENV !== 'production';

export const logger = pino(
  isDevelopment
    ? {
        level: process.env.LOG_LEVEL || 'info',
        transport: {
          target: 'pino-pretty',
          options: {
            colorize: true,
            translateTime: 'HH:MM:ss',
            ignore: 'pid,hostname',
            destination: 2, // stderr
          },
        },
      }
    : {
        level: process.env.LOG_LEVEL || 'info',
      },
  isDevelopment ? undefined : pino.destination(2) // stderr
);
