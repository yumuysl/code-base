import axios from "axios";

const url = "https://www.sophnet.com/api/open-apis/v1";
const API_KEY =
  "Ck_4IBWjeKw5poaPiLj9mfX-ypoDjjiYHur835SXqqNGfXKmig14uZO5lmFrHqYIdDNsXfbeCKcFWpOK0Nuq9g";
const models = ["Qwen3-235B-A22B-Thinking-2507", "Qwen3-Coder"];

//大模型
let header = {
  Authorization: "Bearer " + API_KEY,
  "Content-Type": "application/json",
};

const instance = axios.create({
  baseURL: url,
  timeout: 300000,
  headers: {
    ...header,
  },
});

async function chatCompletion() {
  try {
    const response = await instance.post("/chat/completions", {
      messages: [
        {
          role: "system",
          content: "你是SophNet的智能助手",
        },
        {
          role: "user",
          content: "请查看react的最新版本",
        },
      ],
      model: models[0],
    });

    console.log("请求成功：", response.data);

    if (response.data && response.data.choices.length > 0) {
      const data = response.data;
      let contents = data.choices.map((tmp) => tmp.message.content);
      console.log("内容长度：", contents.length);
      console.log("内容：", contents);
      return contents;
    }
  } catch (error) {
    console.log("错误：", error);
    return error.messages;
  }
}

chatCompletion()
  .then((data) => console.log("最终响应：", data))
  .catch((err) => console.error(err));
