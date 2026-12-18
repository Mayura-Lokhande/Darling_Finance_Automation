
import { Page, expect } from '@playwright/test'
import { BasePage } from './basePage'

export class FinancialPerformancePage extends BasePage {

  private maximizeChatButton
  private chatInput
  private sendButton
  private queryStartTime: number = 0

  constructor(page: Page) {
    super(page)

    this.maximizeChatButton = page.locator(
      'button.maximizeChatButton'
    )

    this.chatInput = page.getByTestId('ChatTextInput')

    this.sendButton = page.getByTestId('ChatTextSendButton')
  }

  async maximizeChat() {
    console.log('Waiting for chat maximize button...')

    await this.maximizeChatButton.waitFor({
      state: 'visible',
      timeout: 10000
    })

    await this.maximizeChatButton.click()

    console.log('Maximize chat button clicked')

    await expect(this.chatInput).toBeVisible({
      timeout: 10000
    })

    await expect(this.chatInput).toBeEnabled()

    console.log('Chat window expanded successfully')
  }

  async verifyChatInputVisible() {
    await expect(this.chatInput).toBeVisible()
    await expect(this.chatInput).toBeEnabled()
  }

  async submitQuery(query: string) {
    await this.verifyChatInputVisible()

    // Wait until the previous AI response is fully completed
    await expect(this.sendButton).toBeEnabled({
      timeout: 25000
    })

    console.log(`Entering query: ${query}`)

    await this.chatInput.fill(query)

    await expect(this.sendButton).toBeEnabled()

    this.queryStartTime = Date.now()

    await this.sendButton.click()

    console.log('Send button clicked successfully')

    await expect(this.chatInput).toBeEmpty({
      timeout: 10000
    })

    console.log('Query submitted successfully')
  }

  async verifyExpectedValues(
    expectedValues: string[],
    maxResponseTimeMs: number
  ) {
    for (const value of expectedValues) {

      console.log(`Validating expected value: ${value}`)

      const answer = this.page.getByText(value, {
        exact: false
      }).first()

      await expect(answer).toBeVisible({
        timeout: maxResponseTimeMs
      })
    }

    // Wait until AI finishes generating the complete response
    await expect(this.sendButton).toBeEnabled({
      timeout: maxResponseTimeMs
    })

    const responseTime = Date.now() - this.queryStartTime

    console.log(`AI complete response time: ${responseTime} ms`)

    expect(
      responseTime,
      'AI response exceeded maximum response time'
    ).toBeLessThanOrEqual(maxResponseTimeMs)

    console.log('Expected values validated successfully')
  }
}
