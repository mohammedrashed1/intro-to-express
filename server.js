const express = require("express")

const app = express()


app.get("/", function(req, res){
    res.sendFile(__dirname + '/views/index.html')
})

app.get("/about", function(req, res){
    res.sendFile(__dirname + '/views/about.html')
})

app.listen(3000, function(){
    console.log("server is running")
})

app.use(express.static('public'));
