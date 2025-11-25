import { Page } from '@playwright/test';

// load env variables from .env file
import { config as loadEnv } from 'dotenv';
const env = loadEnv({ path: './env/.env' });

export function setGlobalSettings(page: Page) {
    const navigationTimeout = parseInt(env.parsed?.UI_AUTOMATION_NAVIGATION_TIMEOUT || '50000');
    const commandTimeout = parseInt(env.parsed?.UI_AUTOMATION_NAVIGATION_TIMEOUT || '50000');

    // Set Global navigation timeout
    page.setDefaultNavigationTimeout(navigationTimeout);

    // Set Global 'command' timeout
    page.setDefaultTimeout(commandTimeout);
}