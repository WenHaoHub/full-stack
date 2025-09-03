//读取数据模型   模型js模块会暴露模型名字
const { shopModel } = require("./models/shopModel.js");


module.exports.getList = async (data) => {
  let isdata = await shopModel.find({});
  return {
    data: isdata,
}
};
module.exports.addList = async (data) => {
  return await shopModel.create(data);
};
