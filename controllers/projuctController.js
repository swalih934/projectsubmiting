const project=require ('../model/ProjectModel')

exports.addProject=async(req,res)=>{
    try{
        
        const {title,description,completed
           
        }=req.body
        const newProject=new project({
            title,description,completed
          
        })
        await newProject.save()
        res.status(200).json(newProject)
    }
    catch(err){
console.log(err);
res.status(400).json(err)

    }
}

exports.getprojects=async(req,res)=>{
    try{
        const pro=await project.find()
        res.status(200).json(pro)
    }
    catch(err){
        console.log(err);
        res.status(400).json(err)
        
    }
}

exports.deleteProject =async (req,res)=>{
    try{
        const {id}=req.params
        const proj=await project.findOneAndDelete({ _id:id})
        res.status(200).json(proj)
    }
    catch(err){
        console.log(err);
        res.status(400).json(err)
        
    }
 }

exports.updateProject = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, completed } = req.body;

    // Find existing project
    const existingProject = await project.findById(id);

    if (!existingProject) {
      return res.status(404).json({ message: "Project not found" });
    }

    // Update fields if they exist in the request
    if (title !== undefined) existingProject.title = title;
    if (description !== undefined) existingProject.description = description;
    if (completed !== undefined) existingProject.completed = completed;

    // Save the updated project
    await existingProject.save();

    res.status(200).json(existingProject);
  } catch (err) {
    console.error("Error updating project:", err);
    res.status(500).json({ message: "Failed to update project", error: err });
  }
};
// Toggle task completion status
exports.toggleCompleted = async (req, res) => {
  try {
    const { id } = req.params;

    const task = await project.findById(id);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    task.completed = !task.completed; // Toggle the value
    await task.save();

    res.status(200).json(task);
  } catch (error) {
    console.error("Error toggling task:", error);
    res.status(500).json({ message: "Failed to toggle task", error });
  }
};


