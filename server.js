// step 1: import express module
const express = require('express');

// step 2: create an express application
const app = express();

//body parshing (this handles the entire parsing of the json so your server can understand it, without it, youd get an error)
app.use(express.json())  
//js is understood by the server, but json is not, so we need to use the express.json() middleware to parse the json data sent by the client. This allows us to access the data in the request body as a JavaScript object.


const studentInfo = [
  {name: "John Doe", age: 20, major: 'Computer Science' },
  {name: "Jane Smith", age: 22, major: 'Mathematics' },
  {name: "Emily Johnson", age: 19, major: 'Physics' }
];

//json keys are enclosed in double quotes, but in js we can use single quotes or no quotes at all. In json, we must use double quotes for keys and string values. So we need to convert the studentInfo array to a json format before sending it to the client. We can do this by using the JSON.stringify() method, which converts a JavaScript object to a json string. However, express provides a convenient method called res.json() that automatically converts the JavaScript object to json format and sets the appropriate content type header for the response.

app.get("/all-data", (req, res)=>{
  res.json(studentInfo)  //the stidentInfo is not a json data, it is a JavaScript object. So we need to convert it to json data before sending it to the client. We can use the json() method of the response object to do this.
});


app.get("/all-data", (req, res)=>{
  res.json(studentInfo[0])  //the [0] we are displaying only the first object of the studentInfo array. If we want to display all the objects in the array, we can simply send the entire array as a json response.
});


// step 3: define a route for the root URL
app.get('/', function (req, res) {
  res.send('Hello, World! Welcome to Express.js!');
});  //use.string if you want to send a string response, use.json if you want to send a json response. The send() method can be used to send a string response, while the json() method can be used to send a json response.

app.get('/about', function (req, res) {
  res.send('This is the about page of our Express.js application.');
});

app.get('/contact', function (req, res) {
  res.send('This is the contact page. You can reach us at contact@example.com.');
});

// step 4: start the server and listen on a specific port
app.listen(3000, function() {
    console.log(`Server is up and running`);
});







