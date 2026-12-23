import type { Browser } from '@playwright/test';
import type { Result } from '../../../common/result.js';
import { success, failure } from '../../../common/result.js';
import type { GoToOptivemEventsRequest } from '../../port/dtos/GoToOptivemEventsRequest.js';
import type { GoToOptivemEventsResponse } from '../../port/dtos/GoToOptivemEventsResponse.js';
// optivem-sample:begin
import type { GreetRequest } from '../../port/dtos/GreetRequest.js';
import type { GreetResponse } from '../../port/dtos/GreetResponse.js';
// optivem-sample:end
import type { SystemError } from '../../port/dtos/errors/SystemError.js';
import type { OptivemEventsDriver } from '../../port/optivem-events-driver.js';
import { OptivemEventsUiClient } from './client/OptivemEventsUiClient.js';
// optivem-sample:begin
import { HomePage } from './client/pages/HomePage.js';
// optivem-sample:end

export class OptivemEventsUiDriver implements OptivemEventsDriver {
  private readonly client: OptivemEventsUiClient;

  constructor(baseUrl: string, browser: Browser) {
    this.client = new OptivemEventsUiClient(baseUrl, browser);
  }

  async goToOptivemEvents(_request: GoToOptivemEventsRequest): Promise<Result<GoToOptivemEventsResponse, SystemError>> {
    const result = await this.client.openHomePage();
    if (result.success) return success({});
    return failure(result.error);
  }

  // optivem-sample:begin
  async greet(request: GreetRequest): Promise<Result<GreetResponse, SystemError>> {
    const pageResult = await this.client.openHomePage();
    if (!pageResult.success) return failure(pageResult.error);

    const greetingPage = pageResult.value;
    await greetingPage.inputUserId(request.userId);
    await greetingPage.clickGreet();

    const notificationResult = await greetingPage.getResult();
    if (notificationResult.success) {
      return success({ message: HomePage.getMessage(notificationResult.value) });
    }
    return failure(notificationResult.error);
  }
  // optivem-sample:end

  async close(): Promise<void> {
    await this.client.close();
  }
}
