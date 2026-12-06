interface BXTAuthOptions {
    name: string;
    ownerid: string;
    url?: string;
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
interface BXTAuthAppData {
    numUsers: number;
    numKeys: number;
    app_ver: string;
    customer_panel: string;
    onlineUsers: number;
}
export default class BXTAuth {
    private name;
    private ownerid;
    private url;
    static readonly CLOUDFLARE_DNS: string[];
    private loggingEnabled;
    private sessionid?;
    private initialized;
    user_data: BXTAuthUserData | null;
    app_data: BXTAuthAppData | null;
    constructor(options: BXTAuthOptions);
    get_hwid(): Promise<string>;
    init(): Promise<{
        success: boolean;
        message: string;
    }>;
    register(username: string, password: string, license: string, hwid?: string): Promise<{
        success: boolean;
        message: any;
        user_data: BXTAuthUserData | null;
    } | {
        user_data?: undefined;
        success: boolean;
        message: any;
    }>;
    upgrade(username: string, license: string): Promise<{
        success: boolean;
        message: any;
    }>;
    login(username: string, password: string, code?: string, hwid?: string): Promise<{
        success: boolean;
        message: any;
        user_data: BXTAuthUserData | null;
    } | {
        user_data?: undefined;
        success: boolean;
        message: any;
    }>;
    license(license: string, code?: string, hwid?: string): Promise<{
        success: boolean;
        message: any;
        user_data: BXTAuthUserData | null;
    } | {
        user_data?: undefined;
        success: boolean;
        message: any;
    }>;
    var(name: string): Promise<any>;
    getvar(name: string): Promise<any>;
    setvar(name: string, value: string): Promise<boolean>;
    ban(): Promise<boolean>;
    file(id: string): Promise<any>;
    webhook(id: string, param: string, body?: string, conttype?: string): Promise<any>;
    check(): Promise<boolean>;
    checkblacklist(): Promise<boolean>;
    log(message: string): Promise<void>;
    fetchOnline(): Promise<number | false | null>;
    fetchStats(): Promise<void>;
    chatGet(channel: string): Promise<any>;
    chatSend(message: string, channel: string): Promise<boolean>;
    changeUsername(username: string): Promise<{
        success: boolean;
        message: any;
    }>;
    logout(): Promise<{
        success: boolean;
        message: string;
    }>;
    enable2FA(code?: string): Promise<{
        success: boolean;
        message: any;
        "2fa": any;
    } | {
        "2fa"?: undefined;
        success: boolean;
        message: any;
    }>;
    disable2FA(code: string): Promise<{
        success: any;
        message: any;
    }>;
    checkinit(): Promise<void>;
    private __do_request;
    private redactField;
    private __load_app_data;
    private __load_user_data;
}
export {};
