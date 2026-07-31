import express from 'express'
import db from '../db.js'

const router =express.Router()

//get all todoes and login-in user - connected with middleware
router.get('/',(req,res)=>{
    const getTodos = db.prepare(`SELECT * FROM todos WHERE user_id = ?`)
    const todos=getTodos.all(req.userId)
    res.json(todos)
})

//create a new todo
router.post('/',(req,res)=>{
    const {task}=req.body
    const insertTodo= db.prepare('INSERT INTO todos (user_id,task) VALUES(?,?)')
  const result =insertTodo.run(req.userId,task)

  res.json({id:result.lastInsertRowid,task, completed: 0})
})

//update the todes 
router.put('/:id',(req,res)=>{
    const {completed}=req.body
    const{id} =req.params

    const upatedTodo =db.prepare(`UPDATE todos SET completed =? WHERE id =?`)
    upatedTodo.run(completed,id)
    res.json({message:"Todo completed"})


})

// delete the todes
router.delete('/:id',(req,res)=>{ 
    const {id} =req.params
    const userId = req.userId
    const deleteTodo =db.prepare(`DELETE FROM Todos WHERE id = ? AND user_id = ?`)
    deleteTodo.run(id,userId)
    res.send({message:"todo is deleted"})
})

export default router