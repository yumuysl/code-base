const publicKey = `-----BEGIN PUBLIC KEY-----\nMIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQCvrnyPUMQ/w4/DpO3akOZqsM6nm+410ALn9HE6f+5lB4nir7U+NLHhWv0rsUadfqCiCe9+1LWzfqczKUQwTLILWJKRBVSx8KqZRBS5ZV8J4wj1bmWZUuXQdAJQRD1EVEfYuEYpsIT3eWj8/V8qxm0akIQERqUVodMJpOm0TE3YzQIDAQAB\n-----END PUBLIC KEY-----`;

const privateKey = `-----BEGIN PRIVATE KEY-----\nMIICdwIBADANBgkqhkiG9w0BAQEFAASCAmEwggJdAgEAAoGBAK+ufI9QxD/Dj8Ok7dqQ5mqwzqeb7jXQAuf0cTp/7mUHieKvtT40seFa/SuxRp1+oKIJ737UtbN+pzMpRDBMsgtYkpEFVLHwqplEFLllXwnjCPVuZZlS5dB0AlBEPURUR9i4RimwhPd5aPz9XyrGbRqQhARGpRWh0wmk6bRMTdjNAgMBAAECgYA2bjg3aw2yt9OGCUaMblKFgcw1T/GJCK6t0SV3u4VQFfrZmhjscgUezkMcU2uOhlocejmSsTKurzH8fu+ai1ip+cMFaXzU9mdp9eYnZI7LLjvHtn4JhZXYHWiDNXHqjLXlNMF5iRDCRuvQzXQskmVYiHzfCR0uq1bLikfeHui9AQJBANvTlp/8bwKQpqNW+TjLsx0Xn0mutZaq+phQtz3STeoZ9h0y67n4plL6BcacPxV9AjCkSA+snnTtvAoFFxKCSA0CQQDMlz+7Y7QejFINR5zQJVo2+/C19WlBg5+kSZa7Iq64I8zPt2qP+wIxIuGp9WOb1WSXIOkcbbUixA7eNpJseuPBAkEA10Ezp2maklpusldCJ5lfxMcS1SXc7rJyPKAdLs42OVw+oYzxQuP2ih4Fddwd8b69XEAhyCdx6nG4xd8CHr+wKQJBAKiczo2lskCq7MS9DGQPJLbEFLIhu8merOc9Ltiz0MM53gYi59QZzsioMstbzegUin5zRSuEzxAD/SzuVObKsQECQEPoaTdZN48NbIMPGUwQS08v3W/yEWqPxGpo2HTAXV/eUT1ycMzuLus0jjgI8Zah/KLMqL4ZX6NeSiUPblqlTzM=\n-----END PRIVATE KEY-----`;

const crypto = require("crypto");

//RSA加密
let obj = { /**/ mobile: "123456", /**/ identityTag: "反诈精英" /**/ };

// //注意：无法签名大块数据，如下面的
// let obj = {
//   bizContent: 'dsdreeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee',
//   sysSourceCode: 'ZKING',
//   supplierCode: 'SaiBaoBao'
// }

let data = Buffer.from(JSON.stringify(obj));

const encrypted = crypto.publicEncrypt(publicKey, data);

console.log("打印加密后数据", encrypted.toString("base64"));

//RSA解密
const decrypted = crypto.privateDecrypt(privateKey, encrypted);

console.log("打印解密后的数据", decrypted.toString());



//其他 - RSA长数据加密逻辑参考（下面的代码是短数据）
// const str = 'hello ashin!'

// const buffer = Buffer.from(str, 'utf8')

// const MAX_ENCRYPT_BLOCK = 86

// let res = ''

// let offset = 0

// while (buffer.length > offset) {
//     const encrypted = crypto.privateEncrypt(publicKey, buffer.slice(offset, offset + MAX_ENCRYPT_BLOCK))
//     res = res + encrypted.toString('base64')
//     console.log('chunk length: ', res.length)
//     offset += MAX_ENCRYPT_BLOCK
// }

// console.log('加密', res)
// console.log(publicKey2.length)



//RSA签名
const sign = crypto.createSign('RSA-SHA256');
sign.update(data)

const signture = sign.sign(privateKey, 'base64')
console.log("打印签名", signture)

//RSA验签
const verify = crypto.createVerify('RSA-SHA256');
verify.update(data);

const isValid = verify.verify(publicKey, signture, 'base64')
console.log("打印验签结果", isValid)


//JSEncrypt库：待安装
// 分段加密函数
function encryptLongData(publicKey, data) {
  jsEncrypt.setPublicKey(publicKey);

  // RSA 公钥能处理的数据最大字节数：keySize / 8 - 11 字节 (PKCS#1 v1.5 padding)
  const keySize = 1024
  const maxChunkSize = Math.floor( keySize / 8) - 11;
  console.log("打印maxChunkSize", maxChunkSize)

  let encryptedChunks = [];

  for (let i = 0; i < data.length; i += maxChunkSize) {
    let chunk = data.slice(i, i + maxChunkSize);
    let encryptedChunk = jsEncrypt.encrypt(chunk);
    if (!encryptedChunk) throw new Error("Encryption failed.");
    encryptedChunks = [...encryptedChunks, encryptedChunk];
  }

  return encryptedChunks.join('*'); // 用特殊字符连接，加以区分每个块。
}

// 分段解密函数
function decryptLongData(privateKey, encryptedData) {
  jsEncrypt.setPrivateKey(privateKey);

  // 将之前用特殊字符连接起来的字符串拆开为数组形式。
  const chunksArray = encryptedData.split('*');

  let decryptedChunks = [];
  for (let chunk of chunksArray) {
    let decryptedChunk = jsEncrypt.decrypt(chunk);

    if (!decryptedChunk) throw new Error("解密失败");

    decryptedChunks = [...decryptedChunks, decryptedChunk];
  }
  return decryptedChunks.join('');
}
