import crypto from "node:crypto";
import argon2 from "argon2";
import { envconfig } from "../../config/index.js";

const encryptionEnv = envconfig.encryption;

export class SecurityService {
  encryptionKey = Buffer.from(encryptionEnv.ENCRYPTION_KEY, 'hex');

  encrypt(plainText: string): string {
    const iv = crypto.randomBytes(parseInt(encryptionEnv.IV_LENGTH));
    const cipher = crypto.createCipheriv('aes-256-cbc', this.encryptionKey, iv);
    let encrypted = cipher.update(plainText, 'utf-8', 'hex');
    encrypted += cipher.final('hex');
    return `${iv.toString('hex')}:${encrypted}`;
  }

  decrypt(inputCipher: string): string {
    const parts = inputCipher.split(':');
    if (parts.length !== 2) {
      throw new Error('Invalid cipher payload');
    }
    const [iv, encryptedData] = parts as [string, string];
    const bufferedIv = Buffer.from(iv, 'hex');
    const decripher = crypto.createDecipheriv('aes-256-cbc', this.encryptionKey, bufferedIv);
    let decrypted = decripher.update(encryptedData, 'hex', 'utf-8');
    decrypted += decripher.final('utf-8');
    return decrypted;
  }

  hash(plainText: string): Promise<string> {
    return argon2.hash(plainText);
  }

  compare(plainText: string, hashedText: string): Promise<boolean> {
    return argon2.verify(hashedText, plainText);
  }
}

export default new SecurityService();