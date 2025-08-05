const express=require('express')
  
const projuctController=require('../controllers/projuctController')
const route=express.Router()


route.post('/addproject',projuctController.addProject)
route.get('/getprojects',projuctController.getprojects)
route.delete('/deletepro/:id',projuctController.deleteProject)
route.put('/updatepro/:id',projuctController.updateProject)
route.patch('/toggle/:id', projuctController.toggleCompleted);



module.exports=route