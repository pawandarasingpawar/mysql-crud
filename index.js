const { faker } = require('@faker-js/faker');

const mysql = require('mysql2');

const express=require('express');
const app=express();
const path=require('path');

const methodOverride=require("method-override");

app.use(methodOverride('_method'));
app.use(express.urlencoded({extended:true}));

app.set("view engine ", "ejs");
app.set("views",path.join(__dirname,"/views"));


const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database: 'delta_app',
  password:'pass-of-sql'
});

let getRandomUser=() =>
    
    {
  return [
     faker.string.uuid(),
     faker.internet.username(), // before version 9.1.0, use userName()
     faker.internet.email(),
         faker.internet.password(),
    
    
  ];
}


 
///CLI COMMAND:- & "C:\Program Files\MySQL\MySQL server 8.0\bin\mysql" -u root -p

app.get("/",(req,res)=>{
  let q=" select count(*) from user;";
  try{
    connection.query(q,(err,result)=>{
           if (err) throw err;
            let count=result[0]["count(*)"];
            res.render("home.ejs",{count});
    });
  }catch(err){
    console.log(err);
    res.send("some error in database");
  }

})
//SHOW ROUTE 
 app.get("/user",(req,res)=>{
    let q="SELECT * FROM user ";
try{
     connection.query(q,(err,users)=>{
    if (err) throw err;
    
    res.render("show.ejs",{users});
    
   })

}  catch(err){
  console.log(err);
}
 })

 //Edit route

 app.get("/user/:id/edit",(req,res)=>{
  let {id}=req.params;
  let q=`SELECT * FROM user WHERE id = '${id}' `;
  try{
    connection.query(q,(err,result)=>{
      if(err) throw err;
      let user=result[0];
      res.render("edit.ejs",{user});
    })
  }catch(err){
    console.log(err);
    res.send("some error in database");
  }
  
 })
app.patch("/user/:id",(req,res)=>{
  let {id}=req.params;

  let {password: formPass, username:newUserName}=req.body;

  let q=`SELECT * FROM user WHERE id = '${id}' `;
  try{
    connection.query(q,(err,result)=>{
      if(err) throw err;
      let user=result[0];

      if(formPass!=user.password){
 res.send("password incorrect");
      }else{
            let q2=`UPDATE user SET username='${newUserName}' WHERE id='${id}'`;
            connection.query(q2,(err,result)=>{
              if(err) throw err;
              res.redirect("/user");
            })
          
      
          
      }
      
    })
  }catch(err){
    console.log(err);
    res.send("some error in database");
  
}})

app.delete("/user/:id",(req,res)=>{
  let {id}=req.params;
  let q=`DELETE FROM user WHERE id = '${id}' `;

  connection.query(q,(err,result)=>{
      if(err) throw err;
      res.redirect("/user");
  })
})

app.get("/user/new",(req,res)=>{
  res.render("new.ejs");
})

app.post("/user",(req,res)=>{
     let q="INSERT INTO user (id , username, email, password) VALUES (?,?,?,?)"
     let { id , username , email , password}=req.body;
     connection.query(q,[id,username,email,password],(err,result)=>{
          res.redirect("/user")
     })
})

app.listen("8080",(req,res)=>{
  console.log("app is listening on port 8080");
})




// let q="INSERT INTO user (id , username, email , password) VALUES ?"


// let data=[];
// for(let i=1; i<=100; i++){
//   data.push(getRandomUser());//data of 100 fake users;
// }

