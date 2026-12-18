import { Page } from '@playwright/test'
import { BasePage } from './basePage'

export class AIFinanceDashboardPage extends BasePage {

  private welcomeHeading
  private financialPerformanceButton

  constructor(page: Page) {
    super(page)

    this.welcomeHeading = page.getByRole('heading', {
      name: 'Welcome to AI Finance Dashboard',
      exact: true
    })

    this.financialPerformanceButton = page.getByRole('button', {
      name: /Financial Performance Dashboard/
    })
  }

  async verifyDashboardLoaded() {
    await this.isVisible(this.welcomeHeading)
  }

  async clickFinancialPerformance() {
    await this.financialPerformanceButton.click()
  }
}