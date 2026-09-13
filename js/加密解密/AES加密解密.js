import crypto from "node:crypto";

const contentText = "我的一些小秘密和大秘密，这些东西绝对不能让别人知道";
const password = "654321AA";

const salt = crypto.getRandomValues(new Uint8Array(16));
const iv = crypto.getRandomValues(new Uint8Array(12));
const key = crypto.pbkdf2Sync(password, salt, 100000, 32, "sha512");

//使用aes-256-gcm模式
function encrypto(content) {
  const cipher = crypto.createCipheriv("aes-256-gcm", key, iv);
  let encrypted = cipher.update(content, "utf8", "hex");
  encrypted += cipher.final("hex");
  const authTag = cipher.getAuthTag();
  return { encrypted, authTag };
}

function decrypto(content, authTag) {
  const deciphter = crypto.createDecipheriv("aes-256-gcm", key, iv);
  deciphter.setAuthTag(authTag);
  let decrypted = deciphter.update(content, "hex", "utf8");
  decrypted += deciphter.final("utf8");
  return decrypted;
}

const testEncrypte = encrypto(contentText, password);
console.log("加密：", testEncrypte);
const testDecrypte = decrypto(testEncrypte.encrypted, testEncrypte.authTag);
console.log("解密：", testDecrypte);
