//TODO node.js后端学习

/*_ _ _ _ _ _ _ _ _ _   一、precess模块   _ _ _ _ _ _ _ _ _ _*/
/* let process = require('process')
console.log("precess模块", process.versions); */

/*_ _ _ _ _ _ _ _ _ _   二、Buffer模块   _ _ _ _ _ _ _ _ _ _*/

/*_ _ _ _ _ _ _ _ _ _   三、fs模块   _ _ _ _ _ _ _ _ _ _*/
//
// import fs from "fs/promises";
//
// let path = "F:/code/myProjects/code-base/js/excel/testfiles/data.json";
// fs.stat(path)
//   .then((res) => {
//     console.log("文件信息：", res);
//   })
//   .catch((err) => {
//     console.log(("错误：", err));
//   });

/*_ _ _ _ _ _ _ _ _ _   四、stream模块   _ _ _ _ _ _ _ _ _ _*/

/*_ _ _ _ _ _ _ _ _ _   五、vm模块   _ _ _ _ _ _ _ _ _ _*/
/* const vm = require('node:vm');
const x = 1;
const context = { x: 2 };
vm.createContext(context); // Contextify the object.
const code = 'x += 40; var y = 17;';
// `x` and `y` are global variables in the context.
// Initially, x has the value 2 because that is the value of context.x.
vm.runInContext(code, context);
console.log(context.x); // 42
console.log(context.y); // 17
console.log(x); // 1; y is not defined. */

/*_ _ _ _ _ _ _ _ _ _   六、事件环   _ _ _ _ _ _ _ _ _ _*/
/* setTimeout(()=>{
  console.log("s1--宏任务");
  Promise.resolve().then(()=>{
    console.log("s1.w1 --微任务");
  })
  Promise.resolve().then(()=>{
    console.log("s1.w2 --微任务");
  })
})

Promise.resolve().then(()=>{
  console.log("w--微任务");
  setTimeout(()=>{
    console.log("s2--宏任务");
    Promise.resolve().then(()=>{
      console.log("s2.w1--微任务");
    })
    Promise.resolve().then(()=>{
      console.log("s2.w2--微任务");
    })
  })
  setTimeout(()=>{
    console.log("s3--宏任务");
  })
})

console.log("同步代码") */

/*_ _ _ _ _ _ _ _ _ _   七、 stream流   _ _ _ _ _ _ _ _ _ _*/

/* const rs = fs.createReadStream('js后端API.js',{
  flags: 'r',
  encoding: 'utf-8',
}) */

/* const ws = fs.createWriteStream('jsAPI练习.js', {
  flags: 'w',
  mode: 438,
  fd: null,
  encoding: "utf-8",
  start: 0,
  highWaterMark: 3
})

ws.write('ddd')

ws.on('close',()=>{
  console.log('完成')
}) */

/*_ _ _ _ _ _ _ _ _ _   八、 net模块   _ _ _ _ _ _ _ _ _ _*/

/* //服务器端
const net = require('net');

//创建服务
let server = net.createServer();
const PORT = 7576;
const HOST = 'localhost';

server.listen(PORT);

server.on('listening', ()=>{
  console.log(`服务器已开启在 ${HOST}:${PORT}`);
})

server.on('connection',(socket)=>{
  socket.on('data',(chunk)=>{
    const msg = chunk.toString()
    console.log(msg)

    //回消息
    socket.write(Buffer.from('再记记' + msg));
  })
})

server.on('close', ()=>{
  console.log('服务器关闭了')
})

server.on('error',(err)=>{
  if(err.code == 'EADDRINUSE'){
    console.log('地址正在被使用')
  }else{
    console.log(err)
  }
}) */

// class MyTransfromCode{
//   constructor(){
//     this.packageHeaderLen = 4;
//     this.seriaNum = 0;
//     this.serialLen = 2;
//   }

//   //编码
//   encode(data,serialNum){
//     /**
//      *@Author：hayAloe
//      *@Date: 2023-09-14 21:34:37
//      *@Description:
//      *  1. 先按照指定的长度来申请一片内存空间作为header
//      *  2. 向header中写入标志字符
//      *  3. 返回整体header+body的buffer
//     **/
//     const body = Buffer.from(data);
//     const headerBuf = Buffer.alloc(this.packageHeaderLen);
//     headerBuf.writeInt16BE(serialNum || this.seriaNum);
//     headerBuf.writeInt16BE(body.length, this.serialLen);
//     if(serialNum == undefined){
//       this.serialNum++;
//     }

//     return Buffer.concat([headerBuf, body])
//   }

//   //解码
//   decode(buffer){
//     const headerBuf = buffer.subarray(0, this.packageHeaderLen);
//     const bodyBuf = buffer.subarray(this.packageHeaderLen);

//     return {
//       seriaNum: headerBuf.readInt16BE(),
//       bodyLength: headerBuf.readInt16BE(this.serialLen),
//       body: bodyBuf.toString()
//     }
//   }

//   //获取包大小
//   getPackageLen(buffer){
//     if(buffer.length < this.packageHeaderLen){
//       return 0;
//     }else{
//       return this.packageHeaderLen + buffer.readInt16BE(this.serialLen)
//     }
//   }
// }

// module.exports = MyTransfromCode;

// //初入http   -- net 与 http

/* const net = require('net');
const server = net.createServer();

server.listen('1234', ()=>{
  console.log('服务已启动...')
})

server.on('connection', socket=>{
  socket.on('data', chunk=>{
    console.log(chunk.toString());
  })
  socket.end()
}) */

/*_ _ _ _ _ _ _ _ _ _   九、http   _ _ _ _ _ _ _ _ _ _*/

// const http = require('http');
// const sever = http.createServer((req, res)=>{
//   //req请求是一个可读流，res是一个可写流
//   let temArr = [];
//   req.on("data", data=>{
//     temArr.push(data);
//   })
//   req.on("end", ()=>{
//     let dataAll = Buffer.concat(temArr).toString();
//     console.log(dataAll)
//     res.end("1111")
//     // if(req.headers['content-type'] == 'application/json'){
//     //   let dataObj = JSON.parse(dataAll);
//     //   dataObj.age = '18';
//     //   res.end(JSON.stringify(dataObj));
//     // }
//   })

//   // console.log("------- 响应 -------");
//   // res.statusCode = 302;
//   // res.setHeader("Content-type", "text/html;charset=utf-8")
//   // res.end("task ok")
// })

// sever.listen('1234', ()=>{
//   console.log('外部服务端正在监听中....')
// });

// const http = require('http');
//
// let options = {
//   host: "localhost",
//   port: 1234,
//   path: "/?a=1",
//   method: "POST",
//   headers: {
//     "Content-type": "application/json"
//   }
// }
//
// const agentForClient = http.createServer((requese, response)=>{
//   const agentForServer = http.request(options, (res)=>{
//     //发送给本地
//     let dataAll = [];
//     res.on("data", data=>{
//       dataAll.push(data);
//     });
//     res.on("end", ()=>{
//       response.setHeader("Content-type", "text/html;charset=utf-8")
//       response.end(dataAll.toString());
//       console.log("数据已返回本地")
//     })
//   })
//   agentForServer.end("客户端已收到")
// })
//
// agentForClient.listen('2345', ()=>{
//   console.log("代理已开启")
// })

// let day = new Date();
// console.log("day：", day.getFullYear() + "-" + day.getMonth());

const dataStr = "my friend";
const dataNum = "5";
const dataArr = [1, 2, 3, 4, 5];
let result = dataStr.split(" ");
console.log("数字：", parseInt(dataNum), parseInt(dataStr));

console.log("Str：", dataStr, result, typeof result);
