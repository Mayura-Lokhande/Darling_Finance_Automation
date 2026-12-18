
import { Given, When } from '@cucumber/cucumber'
import { CustomWorld } from '../world/customWorld'
import { AIFinanceDashboardPage } from '../pages/aiFinanceDashboardPage'
import { FinancialPerformancePage } from '../pages/financialPerformancePage'
import queries from '../test-data/financialPerformanceQueries.json'

const queryData = queries.questions

Given(
  'User is on AI Finance Dashboard',
  async function (this: CustomWorld) {

    const dashboard = new AIFinanceDashboardPage(this.page)

    await dashboard.verifyDashboardLoaded()
  }
)

When(
  'User navigates to Financial Performance Dashboard',
  async function (this: CustomWorld) {

    const dashboard = new AIFinanceDashboardPage(this.page)

    await dashboard.clickFinancialPerformance()
  }
)

When(
  'User submits the Winchester EBITDA query',
  async function (this: CustomWorld) {

    const financialPerformance = new FinancialPerformancePage(
      this.page
    )

    await financialPerformance.maximizeChat()

    await financialPerformance.verifyChatInputVisible()

    for (const question of queryData) {

      console.log(`Starting ${question.id}`)

      await financialPerformance.submitQuery(
        question.query
      )

      await financialPerformance.verifyExpectedValues(
        question.expectedValues,
        question.maxResponseTimeMs
      )

      console.log(`${question.id} passed`)
    }
  }
)
