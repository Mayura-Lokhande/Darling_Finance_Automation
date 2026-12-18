import { Then } from '@cucumber/cucumber'
import { CustomWorld } from '../world/customWorld'
import { AIFinanceDashboardPage } from '../pages/aiFinanceDashboardPage'

Then(
  'User should see Welcome to AI Finance Dashboard heading',
  async function (this: CustomWorld) {
    const dashboardPage = new AIFinanceDashboardPage(this.page)
    await dashboardPage.verifyDashboardLoaded()
  }
)