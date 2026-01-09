/* const myTransformCode = require('./js后端API.js')
const tranCode = new myTransformCode();
const net = require('net');
let overageBuffer = null;

let client = net.createConnection({
  port: 7576
});


client.on('connect',()=>{
  console.log('---已建立连接...');
})

//编码分包
client.write(tranCode.encode("风华正茂", 1));
client.write(tranCode.encode("年轻气盛", 2));
client.write(tranCode.encode("啊啊啊啊", 3));

client.on('data', chunk=>{
  //解码
  if(overageBuffer){
    chunk = Buffer.concat([overageBuffer, chunk])
  }
  
  let packageLen = 0;
  while(packageLen = tranCode.getPackageLen(chunk)){
    const packageCon = chunk.subarray(0, packageLen);
    chunk = chunk.subarray(packageLen)
    const ret = tranCode.decode(packageCon);
    console.log(ret)
  }
  overageBuffer = chunk;
})

client.on('error', err=>{
  if(err.code == 'ECONNREFUSED'){
    console.log('主机错误')
  }
})

client.on('close',()=>{
  console.log('---客户端已关闭...');
}) */

// http --- 客户端

// const http = require('http');

// let options = {
//   host: "localhost",
//   port: 7576,
//   path: '/?a=1',
//   method: "POST",
//   headers: {
//     "Content-type": "application/json"
//   }
// }

// const client = http.request(options, res=>{
//   let dataAll = [];
//   res.on('data', data=>{
//     dataAll.push(data)
//   })
//   res.on("end", ()=>{
//     console.log(Buffer.concat(dataAll).toString())
//   })
// })

// client.end('{"name":"haysAloe"}');

// const http = require("http");
// const server = http.createServer((req, res)=>{
//   let dataAll = [];
//   req.on("data", data=>{
//     dataAll.push(data);
//   })
//   req.on('end', ()=>{
//     console.log(Buffer.concat(dataAll).toString())
//     if(req.headers['content-type'] == 'application/json'){
//       res.end("已收到：json格式")
//     }else{
//       res.end("已收到：其他格式")
//     }
//   })
// })
//
// server.listen('1234');
// server.on("listening", ()=>{
//   console.log('外部服务已启动')
// })

const obj = {
  a: 11,
  s: 55,
};

const arr = [1, 3, 6];

console.log("对象遍历：");
for (const key in obj) {
  console.log(key, obj[key]);
}

console.log("遍历数组");
for (const [key, value] of arr) {
  console.log(key, value);
}

