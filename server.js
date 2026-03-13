//port config
const PORT = 3001;
// express config
const exp = require('express');
//config the server application
const app = exp();

// user info
let name = "Malaka Dinesh";
let batch = "25.1";

// serve static files
app.use(exp.static('.'));

app.get('/api', (req, res) => {
    res.json({message: "HELLOW"});
});

// start server
app.listen(PORT, () => {
  console.log(`Server started at port: ${PORT}`);
  console.log(`Name: ${name}`);
  console.log(`Batch: ${batch}`);
});


