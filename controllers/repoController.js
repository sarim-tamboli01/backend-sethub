const mongoose = require("mongoose");
const Repository = require("../models/repoModel.js");
const user = require("../models/userModel.js");
const Issue = require("../models/issueModel.js");

async function getAllRepositories(req, res) {
  try {
    const repositories = await Repository.find({})
      .populate("owner")
      .populate("issues");
    res.json(repositories);
  } catch (err) {
    console.error("Error during getAllRepositories:", err.message);
    res.status(500).json({ message: "Internal server error" });
  }
}
async function createRepository(req, res) {
  const { owner, name, issues, content, description, visibility } = req.body;

  try {
    if (!name) {
      return res.status(400).json({ error: "Repository name is reuired" });
    }
    if (!mongoose.Types.ObjectId.isValid(owner)) {
      return res.status(400).json({ error: "Invalid owner ID" });
    }
    const newRepository = new Repository({
      name,
      owner,
      issues,
      content,
      description,
      visibility,
    });
    const result = await newRepository.save();

    res.status(201).json({
      message: "Repository created successfully",
      repositoryID: result._id,
    });
  } catch (err) {
    console.error("Error during updateUserProfile:", err.message);
    res.status(500).json({ message: "Internal server error" });
  }
}
async function fetchRepositoryById(req, res) {
  const { id } = req.params.id;

  try {
    const repository = await Repository.find({
      _id: id,
    })
      .populate("owner")
      .populate("issues");

    res.json(repository);
  } catch (err) {
    console.error("Error during fetchRepositoryById:", err.message);
    res.status(500).json({ message: "Internal server error" });
  }
}
async function fetchRepositoryByName(req, res) {
  const { name } = req.params;

  try {
    const repository = await Repository.find({
      name    })
      .populate("owner")
      .populate("issues");

    res.json(repository);
  } catch (err) {
    console.error("Error during fetchRepositoryByName:", err.message);
    res.status(500).json({ message: "Internal server error" });
  }
}
async function fetchRepositoriesForCurrentUser(req, res) {
  console.log(req.params);
  const {userID} = req.params;
  try{
    const repositories = await Repository.find({ owner:userID});
    if(!repositories || repositories.length==0){
      return res.status(404).json({message:"No repositories found for the user"});
    }
    console.log(repositories);
    res.json({message:"repository found",repositories});
  }catch(err){
    console.error("Error during fetchRepositoriesForCurrentUser:", err.message);
    res.status(500).json({ message: "Internal server error" });
}}
async function updateRepositoryById(req, res) {
 const {id} = req.param;
 const {content,description} = req.body;
 try{
  const repository = await Repository.findById(id);
  if(!repository){
    return res.status(404).json({message:"Repository not found"});
  }
  repository.content.push(content);
  repository.description = description;
  const updateRepository = await repository.save();
  res.json({
    message:"repository updated successfully",
    updateRepository
  });

 }catch(err){
  console.error("Error during updateRepositoryById:", err.message);
    res.status(500).json({ message: "Internal server error" });
 }
}
async function deleteRepositoryById(req, res) {
  const {id} = req.params;
  try{

    const repository =await Repository.findByIdAndDelete(id);
    if(!repository){
      return res.status(404).json({message:"Repository not found"});
    }
    res.json({
      message:"repository deleted successfully",
      repository
    });
  }catch(err){
  console.error("Error during deleteRepositoryById:", err.message);
    res.status(500).json({ message: "Internal server error" });
 }
}
async function toggleRepositoryById(req, res) {
  const {id} = req.params;

 try{
  const repository = await Repository.findById(id);
  if(!repository){
    return res.status(404).json({message:"Repository not found"});
  }
  repository.visibility = !repository.visibility;
  const updateRepository = await repository.save();
  res.json({
    message:"repository visibility toggled successfully",
    updateRepository
  });

 }catch(err){
  console.error("Error during toggleRepositoryById:", err.message);
    res.status(500).json({ message: "Internal server error" });
 }
}
module.exports = {
  getAllRepositories,
  createRepository,
  fetchRepositoryById,
  fetchRepositoryByName,
  fetchRepositoriesForCurrentUser,
  updateRepositoryById,
  deleteRepositoryById,
  toggleRepositoryById,
};
