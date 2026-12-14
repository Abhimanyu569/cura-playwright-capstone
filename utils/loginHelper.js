import { LoginPage } from '../pages/LoginPage.js';
import { getTestData } from './testDataReader.js';

export async function loginAsValidUser(page) {
  const { username, password } = getTestData().validUser;
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(username, password);
}