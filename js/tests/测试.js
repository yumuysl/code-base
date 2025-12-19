// const net = require('net');
// const myTransformCode = require('./js后端API.js')
// const tranCode = new myTransformCode();

// let server = net.createServer();
// let overageBuffer = null;

// server.listen('7576','localhost');

// server.on('listening', ()=>{
//   console.log('---服务器已启动...');
// })

// server.on('connection', socket=>{
//   console.log("---服务器已连接...")
//   socket.on('data', chunk=>{
//     /**
//      *@Author：hayAloe
//      *@Date: 2023-09-16 11:30:41
//      *@Description: 获取标志字节，分离内容
//      **/
//     if(overageBuffer){
//       chunk = Buffer.concat([overageBuffer, chunk])
//     }

//     let packageLen = 0;
//     while(packageLen = tranCode.getPackageLen(chunk)){
//       const packageCon = chunk.subarray(0, packageLen);
//       chunk = chunk.subarray(packageLen);
//       const ret = tranCode.decode(packageCon);
//       console.log(ret)
//       socket.write(tranCode.encode(ret.body, ret.seriaNum))
//     }
//     overageBuffer = chunk;
//   })
// })


// server.on('error', err=>{
//   if(err.code == 'ECONNRESET'){
//     console.log('---端口正在被使用...')
//   }
// })

// server.on('close', ()=>{
//   console.log('---服务器已断开连接...')
// })



//http代理

// const http = require('http');

// let options = {
//   host: "localhost",
//   port: 1234,
//   path: '/?a=1',
//   method: "POST",
//   headers: {
//     "Content-type": "application/json"
//   }
// }

// const agent = http.createServer((request, response)=>{
//   console.log(request)
  
//   const serve = http.request(options, res=>{
//     let dataAll = [];
//     res.on('data',(data)=>{
//       dataAll.push(data)
//     })
//     res.on("end", ()=>{
//       let resData = Buffer.concat(dataAll).toString();
//       response.end(resData);
//     })
//   })

//   serve.end("代理为外部服务器发送的数据aaa")
// })

// agent.listen('7576', ()=>{
//   console.log("代理已启动...");
// })