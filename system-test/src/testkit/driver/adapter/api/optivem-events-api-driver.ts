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
import { OptivemEventsApiClient } from './client/OptivemEventsApiClient.js';

export class OptivemEventsApiDriver implements OptivemEventsDriver {
  private readonly client: OptivemEventsApiClient;

  constructor(baseUrl: string) {
    this.client = new OptivemEventsApiClient(baseUrl);
  }

  async goToOptivemEvents(_request: GoToOptivemEventsRequest): Promise<Result<GoToOptivemEventsResponse, SystemError>> {
    const result = await this.client.health().checkReadiness();
    if (result.success) return success({});
    return failure(result.error);
  }

  // optivem-sample:begin
  greet(request: GreetRequest): Promise<Result<GreetResponse, SystemError>> {
    return this.client.greetings().greet(request.userId);
  }
  // optivem-sample:end

  async close(): Promise<void> {
    // No resources to release: the API client uses fetch per-call.
  }
}
