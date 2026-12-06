interface BXTAuthOptions {
    name: string;
    ownerid: string;
    version: string;
    hash_to_check?: string;
    url?: string;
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
    private version;
    private hash_to_check?;
    private url;
    private path?;
    private loggingEnabled;
    private sessionid?;
    private initialized;
    user_data: BXTAuthUserData | null;
    app_data: BXTAuthAppData | null;
    private secret;
    constructor(optionsOrName: BXTAuthOptions | string, ownerid?: string, secret?: string, version?: string);
    init(): Promise<void>;
    register(username: string, password: string, license: string, hwid?: string): Promise<void>;
    upgrade(username: string, license: string): Promise<void>;
    login(username: string, password: string, code?: string, hwid?: string): Promise<void>;
    license(license: string, code?: string, hwid?: string): Promise<void>;
    var(name: string): Promise<any>;
    getvar(name: string): Promise<any>;
    setvar(name: string, value: string): Promise<true | undefined>;
    ban(): Promise<true | undefined>;
    file(id: string): Promise<any>;
    webhook(id: string, param: string, body?: string, conttype?: string): Promise<any>;
    check(): Promise<boolean>;
    checkblacklist(): Promise<boolean>;
    log(message: string): Promise<void>;
    fetchOnline(): Promise<number | false | null>;
    fetchStats(): Promise<void>;
    chatGet(channel: string): Promise<any>;
    chatSend(message: string, channel: string): Promise<boolean>;
    changeUsername(username: string): Promise<false | undefined>;
    logout(): Promise<void>;
    enable2fa(code?: string): Promise<void>;
    disable2fa(): Promise<void>;
    checkinit(): Promise<void>;
    get_hwid(): string;
    displayQrCode(qrCodeUrl: string): Promise<void>;
    getCheckSum(): string;
    private sleep;
    private __do_request;
    private logEvent;
    private redactField;
    private __load_app_data;
    private __load_user_data;
}
export {};
