import * as fs from 'fs';
import * as path from 'path';
import * as yaml from 'js-yaml';

export interface AppConfig {
  mongodb: {
    uri: string;
  };
  redis: {
    host: string;
    port: number;
  };
  jwt: {
    secret: string;
    expiresIn: string;
  };
  server: {
    port: number;
    env: string;
  };
}

let config: AppConfig | null = null;

export function loadConfig(): AppConfig {
  if (config) return config;

  const envPath = path.join(process.cwd(), '.env');
  const configPath = path.join(process.cwd(), 'config.yaml');

  const envVars: Record<string, string> = {};
  if (fs.existsSync(envPath)) {
    const envContent = fs.readFileSync(envPath, 'utf-8');
    envContent.split('\n').forEach(line => {
      const [key, ...valueParts] = line.split('=');
      if (key && valueParts.length > 0) {
        envVars[key.trim()] = valueParts.join('=').trim();
      }
    });
  }

  config = {
    mongodb: {
      uri: envVars.MONGODB_URI || 'mongodb://localhost:27017/ai-match',
    },
    redis: {
      host: envVars.REDIS_HOST || 'localhost',
      port: parseInt(envVars.REDIS_PORT || '6379', 10),
    },
    jwt: {
      secret: envVars.JWT_SECRET || 'default-secret-key',
      expiresIn: envVars.JWT_EXPIRES_IN || '7d',
    },
    server: {
      port: parseInt(envVars.PORT || '3001', 10),
      env: envVars.NODE_ENV || 'development',
    },
  };

  return config;
}

export function getConfig(): AppConfig {
  if (!config) {
    return loadConfig();
  }
  return config;
}
