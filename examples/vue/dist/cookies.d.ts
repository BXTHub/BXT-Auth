export interface CookieOptions {
    maxAge?: number;
    expires?: Date;
    httpOnly?: boolean;
    secure?: boolean;
    sameSite?: 'strict' | 'lax' | 'none';
    path?: string;
}
interface BXTAuthUserData {
    username: string;
    ip: string;
    hwid: string;
    expires: number;
    createdate: number;
    lastlogin: number;
    subscription: string;
    subscriptions: string;
}
export declare const cookies: {
    set: (name: string, value: string, options?: CookieOptions) => void;
    get: (name: string) => string | null;
    remove: (name: string, path?: string) => void;
};
export declare const sessionStorage: {
    setUser: (userData: BXTAuthUserData) => void;
    getUser: () => BXTAuthUserData | null;
    setAuth: (sessionId: string) => void;
    getAuth: () => string | null;
    clearAll: () => void;
};
export {};
