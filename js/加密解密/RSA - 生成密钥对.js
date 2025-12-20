const crypto = require('crypto');

// 生成RSA密钥对：pkcs1格式，对于java需要转为pkcs8格式的
crypto.generateKeyPair('rsa', {
  modulusLength: 1024, // 密钥长度
  publicKeyEncoding: {
    type: 'spki', // 使用PKCS#1格式的公钥
    format: 'pem', // PEM格式
  },
  privateKeyEncoding: {
    type: 'pkcs8', // 使用PKCS#1格式的私钥兼容opoenssl
    format: 'pem', // PEM格式
  },
}, (err, publicKey, privateKey) => {
  if (err) throw err;

  // 公钥和私钥
  console.log('Public Key:', publicKey);
  console.log('Private Key:', privateKey);

  // 将私钥保存到文件
  const fs = require('fs');
  fs.writeFileSync('C:/Users/28625/OneDrive/Desktop/加密解密/privateKey.pem', privateKey);

  // 将公钥保存到文件
  fs.writeFileSync('C:/Users/28625/OneDrive/Desktop/加密解密/publicKey.pem', publicKey);
});