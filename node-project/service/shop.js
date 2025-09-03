const { getList } = require("../dao/shopDao.js");

module.exports.getList = async (data) => {
  const msg = await getList(data);
  if (msg.data.length > 0) {
    return {
        data: msg,
        success: true
    }
} else {
    return {
        data: null,
        success: false
    }
}
};
module.exports.addList = async (data) => {
  return  await addList(data);
};
