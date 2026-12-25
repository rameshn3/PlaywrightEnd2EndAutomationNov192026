import { readFileSync } from 'node:fs';
import * as path from 'node:path';
import * as dotenv from 'dotenv';
import { test as base } from '@playwright/test';
import { OrangeHrmDashboardPage } from '../pages/orangeHrmDashboardPage';
import { OrangeHrmLoginPage } from '../pages/orangeHrmLoginPage';
import { OrangeHrmPimPage } from '../pages/orangeHrmPimPage';

const uatEnvPath = path.resolve(process.cwd(), 'env', '.env.uat');
const uatEnv = dotenv.parse(readFileSync(uatEnvPath));

function requiredUatSetting(key: string): string {
  const value = uatEnv[key];
  if (!value) {
    throw new Error(`Missing required ${key} setting in env/.env.uat`);
  }
  return value;
}

const baseUrl = requiredUatSetting('BASE_URL');
const username = requiredUatSetting('ORANGEHRM_USERNAME');
const passwordKeys = Object.keys(uatEnv).filter(
  key =>
    /^ORANGEHRM_.*(?:PASSWORD|PASS|PASSWD)$/i.test(key) &&
    Boolean(uatEnv[key]?.trim()),
);
if (passwordKeys.length !== 1) {
  throw new Error(
    `Expected one non-empty OrangeHRM password setting in env/.env.uat; found ${passwordKeys.length}`,
  );
}
const password = requiredUatSetting(passwordKeys[0]);

type OrangeHrmFixtures = {
  orangeHrmLoginPage: OrangeHrmLoginPage;
  orangeHrmDashboardPage: OrangeHrmDashboardPage;
  authenticatedOrangeHrmDashboard: OrangeHrmDashboardPage;
  authenticatedOrangeHrmPimPage: OrangeHrmPimPage;
};

export const test = base.extend<OrangeHrmFixtures>({
  orangeHrmLoginPage: async ({ page }, use) => {
    await use(new OrangeHrmLoginPage(page, baseUrl, username, password));
  },
  orangeHrmDashboardPage: async ({ page }, use) => {
    await use(new OrangeHrmDashboardPage(page));
  },
  authenticatedOrangeHrmDashboard: async (
    { page, orangeHrmLoginPage },
    use,
  ) => {
    await orangeHrmLoginPage.login();
    await use(new OrangeHrmDashboardPage(page));
  },
  authenticatedOrangeHrmPimPage: async (
    { page, orangeHrmLoginPage },
    use,
  ) => {
    await orangeHrmLoginPage.login();
    await use(new OrangeHrmPimPage(page));
  },
});

export { expect } from '@playwright/test';
