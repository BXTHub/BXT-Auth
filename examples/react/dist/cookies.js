export const cookies = {
    set: (name, value, options = {}) => {
        if (typeof document === 'undefined')
            return;
        let cookieString = `${name}=${encodeURIComponent(value)}`;
        if (options.maxAge) {
            cookieString += `; max-age=${options.maxAge}`;
        }
        if (options.expires) {
            cookieString += `; expires=${options.expires.toUTCString()}`;
        }
        if (options.path) {
            cookieString += `; path=${options.path}`;
        }
        else {
            cookieString += `; path=/`;
        }
        if (options.secure) {
            cookieString += `; secure`;
        }
        if (options.sameSite) {
            cookieString += `; samesite=${options.sameSite}`;
        }
        document.cookie = cookieString;
    },
    get: (name) => {
        if (typeof document === 'undefined')
            return null;
        const cookies = document.cookie.split(';');
        for (let cookie of cookies) {
            const [cookieName, cookieValue] = cookie.trim().split('=');
            if (cookieName === name) {
                return decodeURIComponent(cookieValue);
            }
        }
        return null;
    },
    remove: (name, path = '/') => {
        if (typeof document === 'undefined')
            return;
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=${path}`;
    }
};
export const sessionStorage = {
    setUser: (userData) => {
        cookies.set('bxtauth_user', JSON.stringify(userData), {
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax'
        });
    },
    getUser: () => {
        const userData = cookies.get('bxtauth_user');
        return userData ? JSON.parse(userData) : null;
    },
    setAuth: (sessionId) => {
        cookies.set('bxtauth_session', sessionId, {
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax'
        });
    },
    getAuth: () => {
        return cookies.get('bxtauth_session');
    },
    clearAll: () => {
        cookies.remove('bxtauth_user');
        cookies.remove('bxtauth_session');
    }
};
