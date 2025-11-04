import { Context, Next } from 'hono';
import { InertiaHonoAdapter } from './Adapter';

/**
 * Extend Hono Context to include inertia
 */
declare module 'hono' {
	interface ContextVariableMap {
		inertia: InertiaHonoAdapter;
	}
}

export class InertiaMiddleware {
	static async apply(c: Context, next: Next) {
		const inertia = new InertiaHonoAdapter({
			version: '1',
		});

        /** Globally shared props */
		inertia.share({
			applicationName: 'Cloudflare Inertia App',
		});

		c.set('inertia', inertia);

		await next();
	}
}
