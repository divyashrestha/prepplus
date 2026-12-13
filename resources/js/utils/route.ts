// Simple route helper for Inertia.js using Ziggy routes
import { Ziggy } from '@/routes/ziggy';

interface ZiggyRoute {
    uri: string;
    methods: string[];
    parameters?: string[];
    bindings?: Record<string, string>;
}

interface ZiggyRoutes {
    [key: string]: ZiggyRoute;
}

interface Ziggy {
    url: string;
    port: number;
    defaults: Record<string, any>;
    routes: ZiggyRoutes;
}

const route = (
    name: string,
    params: Record<string, any> | number | string = {},
    absolute: boolean = true,
): string => {
    const routeObj = Ziggy.routes[name];
    if (!routeObj) {
        console.warn(`Route ${name} not found`);
        return '#';
    }

    let url = routeObj.uri;
    if (params) {
        // If params is a number or string, convert to object with 'id' key
        const paramsObj = typeof params === 'object' ? params : { id: params };
        Object.keys(paramsObj).forEach((key) => {
            url = url.replace(`{${key}}`, paramsObj[key]);
        });
    }

    return absolute ? `${Ziggy.url}${url}` : url;
};

export { route };
export type { Ziggy };
