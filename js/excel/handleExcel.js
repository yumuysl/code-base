import ExcelJS from "exceljs";
import fs from "fs/promises";
import path from "path";

//读取文件
async function readTargeFile(filePath) {
  const workbook = new ExcelJS.Workbook();
  try {
    //区分文件类型后读取文件
    const fileType = path.extname(filePath);
    console.log("文件格式：", fileType);
    if (fileType[2] === ".csv") {
      return await readCsv(workbook, filePath);
    } else {
      console.log("开始读取：", filePath);
      return await readExcel(workbook, filePath);
      //console.log("读取数据：", allData);
    }
  } catch (err) {
    return err;
  }
}

async function readCsv(workbook, filePath) {
  await workbook.cvs.readFile(filePath);
}

async function readExcel(workbook, filePath) {
  let rowData = [];
  await workbook.xlsx.readFile(filePath);
  workbook.eachSheet((worksheet, sheetId) => {
    console.log("打印sheetId", sheetId);
    const dimensions = worksheet.dimensions;
    console.log("数据范围：", dimensions);
    worksheet.eachRow((row, rowNumber) => {
      if (rowNumber < 18) {
        //rowData.push(row.values);
        console.log("不计入: ", rowNumber);
      } else {
        //row.values = row.values.filter((tmp) => tmp !== "null" || tmp !== null);
        rowData.push({
          paytime: row.values[1],
          paytype: row.values[2],
          paywhere: row.values[3],
          shopname: row.values[4],
          type: row.values[5],
          money: row.values[6].replace("¥", ""),
          method: row.values[7],
        });
      }
    });
    //console.log("数据量：", rowData.length);
  });
  // console.log("打印所有数据", rowData);
  return rowData;
}

/**
 * @filePath: 文件路径
 * @data: 数据
 * @type: 类型，值为 wxpay 或者 alipay
 */
async function keepToJson(filePath, data, type) {
  if (!!data && data.length > 0 && !!filePath) {
    console.log("开始写入数据，验证参数");
  } else {
    console.log("参数异常：", filePath, data);
    return "error";
  }

  //追加到现有数据
  let existingData = {};
  try {
    const oldJsonContent = await fs.readFile(filePath, "utf8");
    existingData = JSON.parse(oldJsonContent);
  } catch (err) {
    if (err.code == "ENOENT") {
      console.log("文件不存在，将创建新文件或目录");
      const dir = path.dirname(filePath);
      await fs.mkdir(dir, {
        recursive: true,
      });
    } else {
      throw err;
    }
  }

  const today = new Date();
  const yearmonth = today.getFullYear() + "-" + today.getMonth() + "-" + type;
  let jsonData = {};
  jsonData[yearmonth] = data;
  jsonData = {
    ...jsonData,
    ...existingData,
  };
  await fs.writeFile(filePath, JSON.stringify(jsonData, null, 2), "utf8");
  console.log("写入完成，地址：", filePath);
}

async function main(payFilepath, jsonFilePath) {
  try {
    let payNoteData = await readTargeFile(payFilepath);
    console.log("数据量", payNoteData.length);
    const type = path.extname(payFilepath) === ".csv" ? "alipay" : "wxpay";
    await keepToJson(jsonFilePath, payNoteData, type);
    //TODO:添加日志
  } catch (err) {
    console.log("错误：", err);
  }
}

const payPath = "F:/code/myProjects/code-base/js/excel/testfiles/wx_pay.xlsx";
const jsonPath = "F:/code/myProjects/code-base/js/excel/testfiles/data.json";

main(payPath, jsonPath);
