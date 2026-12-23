import type { OptivemEventsDriver } from '../../../../driver/port/optivem-events-driver.js';
import type { GoToOptivemEventsResponse } from '../../../../driver/port/dtos/GoToOptivemEventsResponse.js';
import { UseCaseResult } from '../../shared/use-case-result.js';
import { VoidVerification } from '../../shared/void-verification.js';
import type { UseCaseContext } from '../../shared/use-case-context.js';
import { BaseOptivemEventsUseCase } from './base/BaseOptivemEventsUseCase.js';

export class GoToOptivemEvents extends BaseOptivemEventsUseCase<GoToOptivemEventsResponse, VoidVerification> {
  constructor(driver: OptivemEventsDriver, context: UseCaseContext) {
    super(driver, context);
  }

  async execute(): Promise<UseCaseResult<GoToOptivemEventsResponse, VoidVerification>> {
    const result = await this.driver.goToOptivemEvents({});

    return new UseCaseResult(result, this.context, (_, ctx) => new VoidVerification(undefined, ctx));
  }
}
