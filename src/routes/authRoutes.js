import express, { json } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import db from '../db.js'

const router =express.Router()

// register a new user endpoint /auth/register

router.post('/register',(req,res)=>{
    const {username,password} = req.body
    const hashPassword = bcrypt.hashSync(password)

    try{
        const formFillIn=db.prepare(`INSERT INTO users(username,password) VALUES(?,?)`)
        const result = formFillIn.run(username,hashPassword)

        //create a pretask
        const pretask=`hey wellcome,you may add your tasks`
        const addForm = db.prepare(`INSERT INTO todos(user_id,task) VALUES(?,?)`)
        const addresult=addForm.run(result.lastInsertRowid,pretask)

        //create a Token
        const token=jwt.sign({id:result.lastInsertRowid},process.env.JWT_SECRET,{expiresIn:'24h'})
        res.json({token})
    }catch(err){
        console.log(err.message)
       res.sendStatus(503)
    }
})

router.post('/login',(req,res)=>{
    const {username,password}= req.body
    try{
        const formFillIn = db.prepare(`SELECT * FROM users WHERE username = ?`)
        const user = formFillIn.get(username)

        if(!user){return res.status(404).send({message:"user not found"})}

        //charking if password is vaild 
        const passwordIsVaild=bcrypt.compareSync(password,user.password)
        if(!passwordIsVaild){return res.status(403).send({message:"password is invaild"})}

        //creating a token
        const token=jwt.sign({id:user.id},process.env.JWT_SECRET,{expiresIn: '24h'})
        res.json({token})
    }catch(err){
        console.log(err.message)
        res.sendStatus(503)
    }
})

export default router