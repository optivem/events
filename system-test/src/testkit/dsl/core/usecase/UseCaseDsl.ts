import type { AppContext, ChannelMode } from '../scenario/app-context.js';
import { UseCaseContext } from '../shared/use-case-context.js';
import { externalSystemModeFromEnv } from '../env.js';
import { OptivemEventsDsl } from './OptivemEventsDsl.js';
import { JsonPlaceholderDsl } from './external/jsonplaceholder/JsonPlaceholderDsl.js';

export class UseCaseDsl {
  private readonly useCaseContext: UseCaseContext;
  private _optivemEventsDsl?: OptivemEventsDsl;
  private _jsonPlaceholderDsl?: JsonPlaceholderDsl;

  constructor(private readonly app: AppContext) {
    this.useCaseContext = new UseCaseContext(externalSystemModeFromEnv());
  }

  optivemEvents(mode?: ChannelMode): OptivemEventsDsl {
    if (mode) {
      this._optivemEventsDsl = new OptivemEventsDsl(this.app.optivemEvents(mode), this.useCaseContext);
    } else {
      this._optivemEventsDsl ??= new OptivemEventsDsl(this.app.optivemEvents(mode), this.useCaseContext);
    }
    return this._optivemEventsDsl;
  }

  jsonPlaceholder(): JsonPlaceholderDsl {
    this._jsonPlaceholderDsl ??= new JsonPlaceholderDsl(this.app.jsonPlaceholderDriver, this.useCaseContext);
    return this._jsonPlaceholderDsl;
  }

  async close(): Promise<void> {
    await this.app.closeAll();
  }
}
