const { faker } = require('@faker-js/faker'); //to genrate random data
const mysql = require('mysql2'); // to connect node to mysql


// let createRandomUser =() =>{
//   return {
//     userId: faker.string.uuid(),
//     username: faker.internet.username(), // before version 9.1.0, use userName()
//     email: faker.internet.email(),
//     avatar: faker.image.avatar(),
//     password: faker.internet.password(),
//     birthdate: faker.date.birthdate(),
//     registeredAt: faker.date.past(),
//   };
// }
//console.log(createRandomUser());

//establishing connection b/w vs code and mysql
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database: 'nodeSQL_app',  //name of our database
  password: 'sumitPASS_WRD.12' //password of mysql
});

//generating random details of a user : userid, username, password , and email
let getRandomUser =() =>{
  return [
    faker.string.uuid(),
    faker.internet.username(),
    faker.internet.email(),
    faker.internet.password(),
  ];
}
//console.log(getRandomUser());


//simple query

// let q = "INSERT INTO user (id, username, email, password) VALUES ?"; //"user array se input lega for each "?" one by one"

// //MANUALLY PUTTING DATA :
// // let users= [
// //   ["123b","123_newuserb","abc@gmail.comb","abcb"],
// //   ["123c","123_newuserc","abc@gmail.comc","abcc"]
// // ];

// //INSERTING IN BULK (USING FAKER ):
// let data =[];
// for(let i=1; i<=100; i++){
//   data.push(getRandomUser()); //100 fake users data
// } 


try{
  connection.query(q, [data], (err,result)=>{
    if(err) throw err;
    console.log(result);//here "result" is an array which contains objects of tables in database "nodesql_app"
  });
}catch(err){
    console.log(err);
};
// connection.end(); //TO END CONNECTION WITH SQL after each execution in the terrminal

//*************************
//routing 

const express= require("express");
const app =express();

//setting view for ejs
const path= require("path");

app.set("view engine","ejs");
app.set("views", path.join(__dirname, "/views"));


app.listen("8080", ()=>{
  console.log("Server is listening to port : 8080");
});


//home route
app.get("/", (req,res)=>{
  let q = "SELECT count(*) from user";
  try{
    connection.query(q ,(err,result)=>{
      if(err) throw err;
      let count=result[0]["count(*)"];
      res.render("home.ejs",{count});
    });
  }
  catch(err){
    console.log(err);
    res.send("some err in db");
  }
});

//show user route
app.get("/user",(req,res)=>{
  let q ="select * from user";
  try{
    connection.query(q, (err,users)=>{
      if(err) throw err;
      res.render("showusers.ejs",{users});
    });
  }
  catch(err){
    console.log(err);
    res.send("error in DB");
  }
})

//EDIT ROUTE
app.get("/user/:id/edit",(req,res)=>{
  let {id}= req.params;
  let q = `SELECT * FROM user WHERE id='${id}'`;
  try{
    connection.query(q, (err,result)=>{
      if(err) throw err;
      let user= result[0];
      res.render("edituser.ejs",{user});
    });
  }
  catch(err){
    console.log(err);
    res.send("Some error in DB");
  };

});

//update route for updating username in DB
const methodOverride = require("method-override"); 
app.use(methodOverride("_method"));
app.use(express.urlencoded({extended: true}));

app.patch("/user/:id",(req,res)=>{
  let {id}= req.params;
  let {password: formPassword,username: newUsername}= req.body;
  let q = `SELECT * FROM user WHERE id='${id}'`;
  try{
    connection.query(q, (err,result)=>{
      if(err) throw err;
      let user= result[0];
      //for wrong password
      if(formPassword != user.password){
        res.send("Wrong Password!!");
      }
      //if correct then update
      else{
        let q2= `UPDATE user SET username='${newUsername}' WHERE id='${id}'`;
        connection.query(q2, (err,result)=>{
          if(err) throw err;
          res.redirect("/user");
        });
      }
    });
  }
  catch(err){
    console.log(err);
    res.send("Some Error in DB");
  }

});

//new user
app.get("/user/new",(req,res)=>{
  res.render("newuser.ejs");
})

const { v4: uuidv4 } = require("uuid");

app.post("/user/new", (req, res) => {
  let { username, email, password } = req.body;
  let id = uuidv4();
  //Query to Insert New User
  let q = `INSERT INTO user (id, username, email, password) VALUES ('${id}','${username}','${email}','${password}') `;
  try {
    connection.query(q, (err, result) => {
      if (err) throw err;
      console.log("added new user");
      res.redirect("/user");
    });
  } catch (err) {
    res.send("some error occurred"); 
  }
});