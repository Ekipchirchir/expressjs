const express = require('express');

const app = express();

//port
const port =3000;

//a wildcard route

app.get('*', function(req, res){
    res.end('Hello world');
});

app.listen(port, function(){
    console.log('The server is running on port', port)
});

