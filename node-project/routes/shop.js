var express = require("express");
var router = express.Router();

const { getList, addList } = require("../service/shop");
// 获取所有订单
router.get("/getShopList", async function (req, res, next) {
  let msg = await getList(req.query);
  console.log(">>>msg", msg);
  if (msg.success) {
    res.send({
      data: msg.data,
      success: msg.success,
    });
  } else {
    res.send({
      data: msg.data,
      success: msg.success,
    });
  }
});
// 添加商品
router.post("/addShopList", async function (req, res, next) {
  let data = req.body;
  let msg = await addList(data);
  if (msg.success) {
    res.send({
      success: true,
    });
  } else {
    res.send({
      success: false,
    });
  }
});
module.exports = router;
