import { ChannelType } from '../../../channel/channel-type.js';
import type { OptivemEventsDriver } from '../../../driver/port/optivem-events-driver.js';
import type { JsonPlaceholderDriver } from '../../../driver/port/external/jsonplaceholder/json-placeholder-driver.js';
import type { ChannelMode } from '../../port/channel-mode.js';

export type { ChannelMode } from '../../port/channel-mode.js';

const STATIC_CHANNEL = ChannelType.API;

export class AppContext {
  private readonly optivemEventsDrivers = new Map<string, OptivemEventsDriver>();
  private readonly channelMode: ChannelMode;
  private readonly channel: string;
  private readonly optivemEventsDriverFactory: (channel: string) => OptivemEventsDriver;
  readonly jsonPlaceholderDriver: JsonPlaceholderDriver;

  constructor(opts: {
    channelMode: ChannelMode;
    channel: string;
    optivemEventsDriverFactory: (channel: string) => OptivemEventsDriver;
    jsonPlaceholderDriver: JsonPlaceholderDriver;
  }) {
    this.channelMode = opts.channelMode;
    this.channel = opts.channel;
    this.optivemEventsDriverFactory = opts.optivemEventsDriverFactory;
    this.jsonPlaceholderDriver = opts.jsonPlaceholderDriver;
  }

  optivemEvents(mode?: ChannelMode): OptivemEventsDriver {
    const resolvedMode = mode ?? this.channelMode;
    const channel = resolvedMode === 'static' ? STATIC_CHANNEL : this.channel;
    if (!this.optivemEventsDrivers.has(channel)) {
      this.optivemEventsDrivers.set(channel, this.optivemEventsDriverFactory(channel));
    }
    return this.optivemEventsDrivers.get(channel)!;
  }

  async closeAll(): Promise<void> {
    for (const driver of this.optivemEventsDrivers.values()) {
      await driver.close();
    }
    await this.jsonPlaceholderDriver.close();
  }
}
