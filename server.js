//http://localhost:5000/?n1=5&&n2=13

//http://localhost:5000/calc?n1=5&n2=13&op=add

//http://localhost:5000/api/factorial?n1=4

const express = require('express');

const cors = require('cors');

const app = express();

app.use(cors());

  app.listen(5000, () =>{

    console.log('Express.js server running at port 5000');

});

app.get('/calc', (req, res) => {

  const x = parseFloat(req.query.n1);

  const y= parseFloat(req.query.n2);

  let op=req.query.op;

  if (isNaN(x) || isNaN(y) || !['add', 'sub', 'mul', 'div'].includes(op))

  {

    return res.send('Invalid input');

  }

  let result=0;

  switch(op)

  {

    case "add" : result=x+y;

        operator='+';

    break;

    case "sub" : result=x-y;

        operator='-';

    break;

    case "mul" : result=x*y;

      operator='*';

    break;

    case "div" : result=x/y;

      operator='/';
      if(y==0){
        res.send('INVALID DATA');
      }

    break;

  }

res.send(`Result: ${x} ${operator} ${y} = ${result.toFixed(2)}`);


});

app.get('/api/factorial', (req, res) =>{

  const x = parseInt(req.query.n1);

  let result=1;

  for(let i=2; i<=x ; i++){

    result=result*i;

  }

  console.log('Result '+result);

  res.send(`Result: ${x}! = ${result}`);

});