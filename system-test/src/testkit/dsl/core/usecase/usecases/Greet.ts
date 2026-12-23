import type { OptivemEventsDriver } from '../../../../driver/port/optivem-events-driver.js';
import type { GreetResponse } from '../../../../driver/port/dtos/GreetResponse.js';
import { UseCaseResult } from '../../shared/use-case-result.js';
import type { UseCaseContext } from '../../shared/use-case-context.js';
import { BaseOptivemEventsUseCase } from './base/BaseOptivemEventsUseCase.js';
import { GreetVerification } from './GreetVerification.js';

export class Greet extends BaseOptivemEventsUseCase<GreetResponse, GreetVerification> {
  private userIdValue = '1';

  constructor(driver: OptivemEventsDriver, context: UseCaseContext) {
    super(driver, context);
  }

  userId(userId: string): this {
    this.userIdValue = userId;
    return this;
  }

  async execute(): Promise<UseCaseResult<GreetResponse, GreetVerification>> {
    const result = await this.driver.greet({ userId: this.userIdValue });

    return new UseCaseResult(result, this.context, (response, ctx) => new GreetVerification(response, ctx));
  }
}
