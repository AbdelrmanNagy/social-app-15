export declare class SecurityService {
    encryptionKey: Buffer<ArrayBuffer>;
    encrypt(plainText: string): string;
    decrypt(inputCipher: string): string;
    hash(plainText: string): Promise<string>;
    compare(plainText: string, hashedText: string): Promise<boolean>;
}
declare const _default: SecurityService;
export default _default;
//# sourceMappingURL=security.service.d.ts.map