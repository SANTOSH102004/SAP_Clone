// Simple router for SPA
class Router {
    constructor() {
        this.routes = {};
        window.addEventListener('hashchange', this.handleRoute.bind(this));
        this.handleRoute();
    }

    addRoute(path, handler) {
        this.routes[path] = handler;
    }

    navigate(path) {
        window.location.hash = path;
    }

    handleRoute() {
        const hash = window.location.hash.slice(1) || 'dashboard';
        const handler = this.routes[hash];
        if (handler) {
            handler();
        } else {
            loadModule(hash);
        }
    }
}

// Initialize router
const router = new Router();

// Add routes if needed, but for now, using loadModule directly
