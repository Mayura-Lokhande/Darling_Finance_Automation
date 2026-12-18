
import { chromium } from 'playwright';

async function main() {
  console.log('Script started');

  const browser = await chromium.launch({ headless: false });

  const context = await browser.newContext({
    storageState: '/Users/sanketbagade/Audacy_Automation/storage/qa-auth.json'
  });

  const page = await context.newPage();

  await page.goto(
    'https://appmod.ai/mode/Project%20Mode/projects/6ae99d9a82f8edee0ef6b5df'
  );

  console.log('Navigating to AppMod...');

  // Click first artifact button
  await page.getByTestId('artifactShare').first().click();

  console.log('Artifact button clicked');

  // Verify Requirement Type heading
  const heading = page.locator('h1').filter({
    hasText: 'Requirement Type'
  });

  await heading.waitFor({
    state: 'visible',
    timeout: 30000
  });

  console.log('Requirement Type verified. Starting messages...');

  const messages = [
    'What should happen if an EMI request contains a valid Ad ID and Material Type but the Content Source field is missing? Should the API reject the entire request or allow it with a warning?',

    'If an EMI is successfully created without a Cart ID, how should WideOrbit identify and track the material instruction until the house number is generated?',

    'How should the system handle multistation orders when the same advertisement needs different material instructions for different stations?',

    'If an order contains multiple dates and complex rotation schedules, how should the EMI payload represent these details to ensure accurate scheduling in WideOrbit?',

    'What should happen if a user submits an EMI for a split feed scenario? Should the system return a specific unsupported scenario error or simply reject the request?',

    'If an existing EMI is revised multiple times, how should the system maintain revision numbers and ensure that older revisions remain available for audit purposes?',

    'What should happen if an order revision contains a valid revision number but an invalid revision date? Should the entire revision request be rejected?',

    'How should the system handle duplicate Ad IDs when multiple EMI requests are submitted simultaneously from vCreative?',

    'If the mass import process for house number generation is unavailable, should EMI creation continue independently? How should the system handle the missing house number later?',

    'How should material group mapping work when an incoming EMI contains a material type that has not yet been configured in WideOrbit? Should the API reject the request or use a default mapping?'
  ];

  for (const message of messages) {
    await page.getByTestId('ChatTextInput').fill(message);

    await page.getByTestId('ChatTextSendButton').click();

    console.log('Message sent:', message);

    await page.waitForTimeout(30000);
  }

  console.log('All 10 messages completed');

  await browser.close();
}

main().catch(console.error);
