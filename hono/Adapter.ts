import { Context } from 'hono';

type SharedData = Record<string, any>;

export class InertiaHonoAdapter {
    private version: string;
    private sharedData: SharedData = {};

    constructor(options: { version: string }) {
        this.version = options.version;
    }

    /**
     * Set shared data that will be available on all pages
     */
    share(key: string, value: any): void;
    share(data: SharedData): void;
    share(keyOrData: string | SharedData, value?: any): void {
        if (typeof keyOrData === 'string') {
            this.sharedData[keyOrData] = value;
        } else {
            this.sharedData = { ...this.sharedData, ...keyOrData };
        }
    }

    render(c: Context, component: string, props: any = {}) {
        const requestProps = { ...this.sharedData, ...props };

        const isInertiaRequest = c.req.header('X-Inertia') === 'true';

        /**
         * For non-Inertia requests, return the page data for template rendering
         */
        if (!isInertiaRequest) {
            return {
                component,
                props: requestProps,
                url: c.req.url,
                version: this.version,
            };
        }


        const currentVersion = c.req.header('X-Inertia-Version');

        if (currentVersion !== this.version) {
            return new Response('', {
                status: 409,
                headers: {
                    'X-Inertia-Location': c.req.url,
                },
            });
        }

        return c.json(
            {
                component,
                props: requestProps,
                url: c.req.url,
                version: this.version,
            },
            {
                headers: {
                    Vary: 'Accept',
                    'X-Inertia': 'true',
                },
            }
        );
    }
}
