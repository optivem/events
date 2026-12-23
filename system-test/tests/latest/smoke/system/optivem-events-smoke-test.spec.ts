import { test, forChannels, ChannelType } from '../fixtures.js';

forChannels(ChannelType.UI, ChannelType.API)(() => {
    test('shouldBeAbleToGoToOptivemEvents', async ({ scenario }) => {
        await scenario.assume().optivemEvents().shouldBeRunning();
    });
});
