const express = require('express');
const app = express();
const port = 8080;

app.get('/', (reqest, response) => {
  res.send('Hello, World!');
});

app.get('/', (reqest, response) =>{
    response.send("Server is up and running")
})

app.listen(port,()=>{
    console.log("Server is listening on port 3000");
})

//line 14 can be written as console.log(`Server is listening on port: ${port}`)

//simulated in memory database of users
const users = [
    { id: 1, name: 'Alice', email: 'alice@example.com' },
    { id: 2, name: 'Bob', email: 'bob@example.com' }
];


//GET all users
app.get(`/users`, (req, res) => {
    res.status(200).json(users);
});



//to GET a single user by ID
app.checkout(`/user/:id`, (req, res) => {
    const id = parseInt(req.params.id);  //params means parameters, //parseInt converts the id from a string to an integer(number)
    const user = users.find(el => el.id === id); //find the user with the matching ID. el means element from the constId
    //el => el.id === id means that if the element i write in my browser is equal to the id of the user in the users array, then return that user
    if (!user) {
        return res.status(404).json({ error: 'User not found' });
    }
    //this means if the element is not found, return a 404 status code with an error message in JSON format. The return statement is used to exit the function early if the user is not found, preventing the rest of the code from executing.
    res.status(200).json(user)
});

