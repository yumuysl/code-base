//const mqtt = require("mqtt");
import mqtt from "mqtt/build";

// 连接到Broker (例如: test.mosquitto.org)
const brokerUrl = "mqtts://x6e301d3.ala.cn-hangzhou.emqxsl.cn: 8883";
const client = mqtt.connect(brokerUrl, {
  username: "Aloe", // 替换为你的用户名
  password: "123456Oo", // 替换为你的密码
  clientId: "device_node_01", // 替换为你的客户端ID
});

const qos = 1;

client.on("connect", function () {
  console.log("Connected");

  // 订阅主题
  client.subscribe("device0001", { qos }, function (err) {
    if (!err) {
      // 发布一条测试消息
      client.publish("device0001/#", { msg: "code test" });
    }
  });
});

client.on("message", function (topic, message) {
  // 打印收到的消息
  console.log(topic + ": " + message.toString());
});
