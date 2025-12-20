const crypto = require("crypto");
const { Buffer } = require("buffer");

class RSAUtils {
  static RSA = "RSA";
  static SIGNATURE_ALGORITHM_MD5 = "md5WithRSAEncryption";
  static MAX_ENCRYPT_BLOCK = 117;
  static MAX_DECRYPT_BLOCK = 128;

  // Constants for error messages
  static NOSUCH_ALGORITHM = "No such encryption algorithm";
  static PUB_NOSUCH_PADDING = "Invalid public key, please check";
  static PUB_NULL = "Public key data is empty";
  static PUB_D_WARNING = "Public key encryption error";
  static PRI_D_WARNING = "Private key decryption error";
  static PUBLIC_VERIFY_ERROR = "Public key verification error";
  static PRIVATE_SIGN_ERROR = "Private key signing error";

  // Test keys (these should be stored securely in a real application)
  static SYS_SOURCE_PUBLIC_KEY = `-----BEGIN PUBLIC KEY-----
MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQDfYRmEpUFTpX6W4fV0IhSt6zlD
+04BwLXoyv4nyqF+mtzxmDWhNI8T6aofdEhqe7V/s1VjLUiJozb0mylrbMCw8Qqy
OXFTGeWWLzBieGWGhT6cqEuiT7+Dn75tXBjD1UOEM3oIN/EP0SAWJdMp2a9YpbdE
gpY9rhMcJ6EcJIGwKwIDAQAB
-----END PUBLIC KEY-----`;

  static SYS_SOURCE_PRIVATE_KEY = `-----BEGIN PRIVATE KEY-----
MIICdwIBADANBgkqhkiG9w0BAQEFAASCAmEwggJdAgEAAoGBAN9hGYSlQVOlfpbh
9XQiFK3rOUP7TgHAtejK/ifKoX6a3PGYNaE0jxPpqh90SGp7tX+zVWMtSImjNvSb
KWtswLDxCrI5cVMZ5ZYvMGJ4ZYaFPpyoS6JPv4Ofvm1cGMPVQ4Qzegg38Q/RIBYl
0ynZr1ilt0SClj2uExwnoRwkgbArAgMBAAECgYEAzFtUsRlOLmwU54xItboIGSQ8
+4iI0OmwggxTf6vNGroqr4uEZLpkut7mGGiVZ3VNkkpKL7VZyzFaMWVR+0k+7evK
mXCIcypRQNdUbOv3N83ipQpFR5kUfcqt7t4qqx3Zcl+wotMi7uX68LnaKArfGhRx
x3N/NXXFPUxnUINX7gECQQDvtthFSEAdZfcol4Faf7mZGKANgM6WdSFGEfU37qUt
1G0GdE7yj8p01GiFrDk97ZahNiuLinIOpcxet32/t8zrAkEA7o4njFhVZT5QX6SG
u2a/1cgBKTBNujrC9Cf6unRxYiiJEnfr6WsIE5Tm+WDqZ3+JrN8ecSajyjdG7kd7
Z3fZwQJANO4zzQCKH7OvIohpqJkBW1vDo5eohjJw2W8HrYUFdhwswrsV35t+gdOR
DMsdjJ4Un549eT9ltfRILzXnD1k/ZwJAHlmzqmVqp/DfpOt3wMv3yCkkDKt6mCD1
wL59Zc9+xXBG0DS1rQLTCjq9kCjGadiOGZJhex/hYs7ZlWM+zhEvgQJBAJtRW6ob
ym6LFiDlMU+zcpYOOCM+PEewjsCQZQmJGgIkquJYQXY/QSh7uKm8ULZHRaSX/uQg
ur86GyWZCkqDySw=
-----END PRIVATE KEY-----`;

  static SUPPLIER_PUBLIC_KEY = `-----BEGIN PUBLIC KEY-----
MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQDNQ6+40SlKkge/sTBp6IkLOP/i
4cjmDFxaldZqzrlp7TRiknfdjXr0ZkxpHqwdSScQb/6fv1uU7JjJ5AM5YJ9o6YD0
mA1gIabwRA4N08N/B5he74mNnEfLt0BoIX38rGV+82w7NFacl97PCFsTSsAh56cq
S6ICISALs6QYJyEYAwIDAQAB
-----END PUBLIC KEY-----`;

  static SUPPLIER_PRIVATE_KEY = `-----BEGIN PRIVATE KEY-----
MIICdwIBADANBgkqhkiG9w0BAQEFAASCAmEwggJdAgEAAoGBAM1Dr7jRKUqSB7+x
MGnoiQs4/+LhyOYMXFqV1mrOuWntNGKSd92NevRmTGkerB1JJxBv/p+/W5TsmMnk
Azlgn2jpgPSYDWAhpvBEDg3Tw38HmF7viY2cR8u3QGghffysZX7zbDs0VpyX3s8I
WxNKwCHnpypLogIhIAuzpBgnIRgDAgMBAAECgYAeZxcg7cIK7IQ/TVRZa3rY8bFc
/opOIKiRNj5TBZmK6fpnW0BrzWfXyUsqCsP9dndVxPDW4nYDIeQjiyU7G2eg01Z3
effVzCTP0Foe4ohMGa/rAizMOuhFmbowonlrQvR1+qJLAMsQoduuou+3WKWSmf81
OU1x/CYuWR1BH0cdmQJBAPalEvgkaIctXa2eW2COlqefEJOJRPEyCWTzUm+3d2Qw
lzvZIffStiLHu0F6PRCeV7J/1gnWlfY0SOE98D1yj18CQQDVDM7Bti31SVaIWuH7
mgEIpz4Bfrr5txgPKWSVh2Qsp4ySCf8Shy+DCHQnISBFqLTHKHUT3LBnkuXxSr+Y
PI3dAkEA7O9lCqWHGJx3Cms+osI3baz7co+CgCWuKqEohxN7CO84yRBsdjKgL0cp
1tvDv6ws2Ne/WNIgW1Sc0mv61jywBwJAGy4kHpCIcnelw4WcuQWfxiPYBEbPwdX7
CswkGfOI8y15AJSn5ww6IoRslSVjwZ9RWOsvbJZGJyCVl2AK63gmPQJBALfZY/hr
KcM8YAQuRpIjJKZ07cFzKANO3Hdt19KnQjWsN7Bdx5dGeffh6Da45mLod2/58Fpn
+6nwWn3jHtVJh60=
-----END PRIVATE KEY-----`;

  static subEncrypt(json, publicKey) {
    try {
      const buffer = Buffer.from(json, "utf8");
      const inputLen = buffer.length;
      const MAX_ENCRYPT_BLOCK = 117; // Typical max block size for RSA with 1024-bit keys

      let encryptedBuffers = [];
      let offset = 0;

      while (inputLen - offset > 0) {
        let end = Math.min(inputLen, offset + MAX_ENCRYPT_BLOCK);
        let chunk = buffer.slice(offset, end);
        let encryptedChunk = crypto.publicEncrypt(
          {
            key: publicKey,
            padding: crypto.constants.RSA_PKCS1_PADDING,
          },
          chunk
        );
        encryptedBuffers.push(encryptedChunk);
        offset = end;
      }

      let encryptedData = Buffer.concat(encryptedBuffers);
      return encryptedData.toString("base64");
    } catch (e) {
      throw new Error(`Encryption failed: ${e.message}`);
    }
  }

  static subDecrypt(cipherText, privateKey) {
    try {
      // const privateKey = loadPrivateKeyByStr(privateKey);
      const encryptedData = Buffer.from(cipherText, "base64");
      const inputLen = encryptedData.length;
      const MAX_DECRYPT_BLOCK = 128; // Typical max block size for RSA decryption with 1024-bit keys

      let decryptedBuffers = [];
      let offset = 0;

      while (inputLen - offset > 0) {
        let end = Math.min(inputLen, offset + MAX_DECRYPT_BLOCK);
        let chunk = encryptedData.slice(offset, end);
        let decryptedChunk = crypto.privateDecrypt(
          {
            key: privateKey,
            padding: crypto.constants.RSA_PKCS1_PADDING,
          },
          chunk
        );
        decryptedBuffers.push(decryptedChunk);
        offset = end;
      }

      let decryptedData = Buffer.concat(decryptedBuffers);
      return decryptedData.toString("utf8");
    } catch (e) {
      throw new Error(`Decryption failed: ${e.message}`);
    }
  }

  static sortBizContent(json) {
    const sortedParams = JSON.parse(json);
    const sortedKeys = Object.keys(sortedParams).sort();

    let content = sortedKeys
      .filter((key) => key !== "")
      .map((key) => `${key}=${sortedParams[key]}`)
      .join(", ");

    return `{${content}}`;
  }

  static sign(json, privateKey) {
    try {
      const sortBizContent = RSAUtils.sortBizContent(json);
      const sign = crypto.createSign(RSAUtils.SIGNATURE_ALGORITHM_MD5);
      sign.update(sortBizContent);
      return sign.sign(privateKey, "base64");
    } catch (error) {
      throw new Error(`${RSAUtils.PRIVATE_SIGN_ERROR}: ${error.message}`);
    }
  }

  static verify(json, sign, publicKey) {
    try {
      const sortBizContent = RSAUtils.sortBizContent(json);
      const verify = crypto.createVerify(RSAUtils.SIGNATURE_ALGORITHM_MD5);
      verify.update(sortBizContent);
      return verify.verify(publicKey, sign, "base64");
    } catch (error) {
      throw new Error(`${RSAUtils.PUBLIC_VERIFY_ERROR}: ${error.message}`);
    }
  }

  static main() {
    // Simulating partner integration with ZiJin process
    const context = "合作方明文报文";

    // Partner encrypts using ZiJin's public key
    const encrypt = RSAUtils.subEncrypt(
      context,
      RSAUtils.SYS_SOURCE_PUBLIC_KEY
    );
    console.log("Encrypted string:", encrypt);

    // Format conversion
    const requestBody = {
      supplierCode: "HZF",
      sysSourceCode: "ZKING",
      bizContent: encrypt,
    };

    // Partner signs using partner's private key
    const sign = RSAUtils.sign(
      JSON.stringify(requestBody),
      RSAUtils.SUPPLIER_PRIVATE_KEY
    );
    console.log("Partner generated signature:", sign);
    console.log("Partner input ciphertext:", JSON.stringify(requestBody));

    const selfVerified = RSAUtils.verify(
      JSON.stringify(requestBody),
      sign,
      RSAUtils.SUPPLIER_PRIVATE_KEY
    );
    console.log("selfVerified result:", selfVerified);

    // Partner responding to ZiJin interface
    const ZKRequestBody =
      '{"bizContent":"QnKOcsH+SdOZ9weOb+RWWZXPit/kUoCJKPrsKOpXVsIZrFmQOMCf8ejMYpi4/Fm1wmEb8bVa/ndfgsfAHFFc301+Z/pBZ/Y3P14xt8uMDZAOeKCXyBfLeIDwAIbgtEy8boyIHEm4XigOTLPTsWJSMzfCaoA+8ucs6jmS1Bo/gK0=","supplierCode":"HZF","sysSourceCode":"ZKING"}';
    const ZKsign =
      "PffABr8sKg5XkabG/6hixbQoAX78IBkl+pFi0mA2rnXdm2xZ+8ETqS8TYQquZgeRXbipWlL4eR6hIHhnvrWWu6fvr6lEHKncV9PfI/1c1qFvrwnT+mJDbNYPA6b9d7HVvlF4RFLkvn1zxZZRZ6qZ8gfOLbfYguuPC7jjDSonkk8=";

    const jsonObject = JSON.parse(ZKRequestBody);

    // Partner verifies using ZiJin's public key
    const verified = RSAUtils.verify(
      ZKRequestBody,
      ZKsign,
      RSAUtils.SYS_SOURCE_PUBLIC_KEY
    );
    console.log("Verification result:", verified);

    // fixed test
    // const tesBody = '{"supplierCode":"HZF","sysSourceCode":"ZKING","bizContent":"3UFrnOdToRckc74Jc1/W7WPvuEayd8lXfr7p6WKB5o9uV6Eh9vIOWdPzByFXpXMkMXyYsDSjuhgAmOOi5ER3PGCcxN+DX21zyDqL92dxJhGe+tpSsYKBI8PX3zEupubD9pNwWxAIxauxntUA0iUQtumyasZRMZy9hpgazlkV6ko="}'
    // const testSign = 'LWq4wDJfiF2sHRJNC4DZ5YLSWQtOq4CP4c0eHH6ZkDONEJLxkhsJJwrFCQqYbQ4PYryRnng/kgh0/QS8iePBYuW+MzbEqqKq4SEx8tgpKDI6NBgb0qg/CcDRMXHxsCAQ6OgmoZyucKmUjv/MXUuaHmzb9rLLlT9OBdqQhVvikg8='

    // const testJsonObject = JSON.parse(tesBody);

    // console.log('testJsonObj: ', testJsonObject)

    // Partner verifies using ZiJin's public key
    // const testVerified = RSAUtils.verify(testJsonObject, testSign, RSAUtils.SYS_SOURCE_PUBLIC_KEY);
    // console.log('Test Verification result:', testVerified);

    // Partner decrypts using partner's private key
    const decrypt = RSAUtils.subDecrypt(
      jsonObject.bizContent,
      RSAUtils.SUPPLIER_PRIVATE_KEY
    );
    console.log("Partner decrypted string:", decrypt);

    const bizContent2 =
      "TR7nqAAvwZPWzZ9xjDMHFUJ3sza75MfCKthNrzalNP9cuv3EOgfr2D8IYo/Pu6U4IhU1jead3fg/q7jiTmfG8GRAG5l4ExxdmpaKNxIso670/CTdbuZYYAI6wDl8sc84G1Lq4D5RfgZ+uOY4hrFvt1kqyMUX/+2FClkr1J7rr80=";
    const decrypt2 = RSAUtils.subDecrypt(
      bizContent2,
      RSAUtils.SYS_SOURCE_PRIVATE_KEY
    );
    console.log("decrypt2:", decrypt2);
  }
}

// Run the main function
RSAUtils.main();
