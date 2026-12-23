import type { OptivemEventsDriver } from '../../../driver/port/optivem-events-driver.js';
import type { UseCaseContext } from '../shared/use-case-context.js';
import { GoToOptivemEvents } from './usecases/GoToOptivemEvents.js';
// optivem-sample:begin
import { Greet } from './usecases/Greet.js';
// optivem-sample:end

export class OptivemEventsDsl {
  constructor(
    private readonly driver: OptivemEventsDriver,
    private readonly context: UseCaseContext,
  ) {}

  goToOptivemEvents(): GoToOptivemEvents {
    return new GoToOptivemEvents(this.driver, this.context);
  }

  // optivem-sample:begin
  greet(): Greet {
    return new Greet(this.driver, this.context);
  }
  // optivem-sample:end

  async close(): Promise<void> {
    await this.driver.close();
  }
}
