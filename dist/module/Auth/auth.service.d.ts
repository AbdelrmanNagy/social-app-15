interface data {
    phone: string;
}
declare class AuthService {
    private userRepositoryInstance;
    private securityService;
    private tokenService;
    constructor();
    health: (body: data) => string;
}
declare const _default: AuthService;
export default _default;
//# sourceMappingURL=auth.service.d.ts.map