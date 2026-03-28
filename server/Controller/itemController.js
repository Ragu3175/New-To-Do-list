const itemslist = require("../models/Itemslist");

const getItem = async(req,res) => {
    try{
        const allItems = await itemslist.find({userId:req.user.id});
        res.status(200).json({message:"items fetched succesfully",items:allItems})
    }catch(err){
        res.status(500).json({message:"failed to fetch data",err})
    }
}

const addItem = async(req,res) => {
    const {title} = req.body;
    try{
        const isinList = await itemslist.findOne({title,userId:req.user.id});
        if(isinList){
            return res.status(404).json({message:"tast is already exists"})
        }
        const newitem = await new itemslist({title,completed:false,userId:req.user.id});
        await newitem.save();
        res.status(201).json({message:"task added succesfully",items:newitem})
    }catch(err){
        console.log("failed to add task",err);
        res.status(500).json({message:"failed to add data",err});
    }
}

const deleteItem = async(req,res) => {
    try{
        const items = await itemslist.findOne({_id:req.params.id,userId:req.user.id});
        if(!items){
            return res.status(404).json({message:"some thing is wrong"});
        }
         await items.deleteOne();
        res.status(201).json({message:"Task deleted ",items});

    }catch(err){
        res.status(500).json({message:"server error while deleting"});
    }
}


const updateItems = async(req,res) => {
    try{
        const item = await itemslist.findOne({_id:req.params.id,userId:req.user.id});
        if(!item){
            return res.status(404).json({message:"task not found"})
        }
        item.completed = !item.completed;
        await item.save();
        console.log(`Item with ID ${req.params.id} updated successfully. New completed status: ${item.completed}`);
        res.status(201).json({message:"updated successfully"})
    }catch(err){
        res.status(500).json({message:"server error while updating"})
    }

}
const clearItems = async(req,res) => {
    try{
        const items = await itemslist.deleteMany({userId:req.user.id});
        console.log(`Cleared all items for user ID: ${req.user.id}. Deleted count: ${items.deletedCount}`);
        res.status(201).json({message:"items cleared succesfully",deletecount:items.deletedCount});
    }catch(err){
        res.status(500).json({message:"server error while clearing",err});
    }
}

module.exports={getItem,addItem,deleteItem,clearItems,updateItems}
