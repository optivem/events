import type { OptivemEventsDriver } from '../../../../../driver/port/optivem-events-driver.js';
import { BaseUseCase } from '../../../shared/base-use-case.js';

export abstract class BaseOptivemEventsUseCase<TResponse, TVerification> extends BaseUseCase<
  OptivemEventsDriver,
  TResponse,
  TVerification
> {}
