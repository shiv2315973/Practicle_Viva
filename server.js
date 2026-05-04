const express =require('express');
const mongoose =require('mongoose');
app.use('express.json');

mongoose.connect()
.then(()=>console.log("DB Connected"))
  .catch(err=>console.log(err));


app.get("./",(req,res) =>{
      res.send("responce send sucessfully");
})


app.listen(3000, () => {
    console.log("your server is running on this Port(3000)");
})
