const mongoose = require('mongoose');
const Issue = require('../models/issueModel');
const user = require("../models/userModel.js");
const Repository = require("../models/repoModel.js");   

async function createIssue(req, res) {
    const {title,description,}=req.body;
    const {id} = req.params;
   try{ const newIssue = new Issue({
        title,
        description,
        repository:id,
    });
    await newIssue.save();
   res.status(201).json(newIssue);
}catch(err){
    console.error("Error during createIssue:", err.message);
    res.status(500).json({ message: "Internal server error" });
}

};
async function updateIssueById(req, res) {
    const {id} =req.params;
    const {title,description,status}=req.body;
    try{
        const issue = await Issue.findById(id);
        if(!issue){
            return res.status(404).json({message:"Issue not found"});
        }
        issue.title=title; 
         issue.description=description;
          issue.status=status;
          await issue.save();
          res.json(issue);

    }catch(err){
    console.error("Error during updateIssueById:", err.message);
    res.status(500).json({ message: "Internal server error" });
}
};
async function deleteIssueById(req, res) {
   const {id} = req.params;
   try{
    const issue = await Issue.findByIdAndDelete(id);
    if(!issue){
        return res.status(404).json({message:"Issue not found"});
   }
   res.json({message:"Issue deleted successfully",issue});
   }catch(err){
    console.error("Error during deleteIssueById:", err.message);
    res.status(500).json({ message: "Internal server error" });
   }
};
async function getAllIssues(req, res) {
 const {id} = req.params;
 try{
    const issues = await Issue.find({repository:id});
    res.status(200).json(issues);
    if(!issues){
        return res.status(404).json({message:"No issues found"});
    };
 }catch(err){
    console.error("Error during deleteIssueById:", err.message);
    res.status(500).json({ message: "Internal server error" });
 }
};
async function getIssueById(req, res) {
 const {id} = req.params;
 try{
    const issue = await Issue.findById(id);
    if(!issue){
        return res.status(404).json({message:"Issue not found"});
    }
    res.json(issue);
 }catch(err){
    console.error("Error during getIssueById:", err.message);
    res.status(500).json({ message: "Internal server error" });
 }
};
module.exports ={
    createIssue,
    updateIssueById,
    deleteIssueById,
    getAllIssues,
    getIssueById
};
