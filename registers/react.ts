import { registerHooks } from 'node:module';
import { GlobalRegistrator } from '@happy-dom/global-registrator';
import * as tsxHooks from '@nodejs-loaders/tsx/tsx.loader.mjs';

// @ts-expect-error
registerHooks(tsxHooks);

GlobalRegistrator.register({
	height: 1080,
	url: 'http://localhost:3000',
	width: 1920,
});
