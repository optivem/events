import type { Result } from '../../common/result.js';
import type { AsyncCloseable } from './shared/async-closeable.js';
import type { GoToOptivemEventsRequest } from './dtos/GoToOptivemEventsRequest.js';
import type { GoToOptivemEventsResponse } from './dtos/GoToOptivemEventsResponse.js';
// optivem-sample:begin
import type { GreetRequest } from './dtos/GreetRequest.js';
import type { GreetResponse } from './dtos/GreetResponse.js';
// optivem-sample:end
import type { SystemError } from './dtos/errors/SystemError.js';

export interface OptivemEventsDriver extends AsyncCloseable {
  goToOptivemEvents(request: GoToOptivemEventsRequest): Promise<Result<GoToOptivemEventsResponse, SystemError>>;
  // optivem-sample:begin
  /** Greets the user by the name JSONPlaceholder has for the id. */
  greet(request: GreetRequest): Promise<Result<GreetResponse, SystemError>>;
  // optivem-sample:end
}
