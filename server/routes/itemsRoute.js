const express = require("express");
const router = express.Router();
const validToken = require("../Middleware/Validtoken")

const {getItem,addItem, deleteItem,clearItems,updateItems} = require("../Controller/itemController");

router.use(validToken);

router.get("/",getItem);

router.post("/",addItem);

router.delete("/:id",deleteItem);

router.put("/:id",updateItems);

router.delete("/",clearItems);


module.exports=router;