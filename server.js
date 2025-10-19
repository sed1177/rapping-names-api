const express = require('express')
const app = express()
const cors = require('cors')
const PORT = 8000

app.use(cors())

/*
require the express package
invoke express = to app so we can use all the express objects. the app object (.get, .listen apart of the express package)

enable cors
setup port

app.use(cors()) -- setup cors

*/
const rappers = {
    '21 savage': {
        'age': 29,
        'birthName': 'Shéyaa Bin Abraham-Joseph',
        'birthLocation': 'London, England'
    },
    'chance the rapper':{
        'age': 29,
        'birthName': 'Chancelor Bennett',
        'birthLocation': 'Chicago, Illinois' 
    },
    'unknown':{
        'age': 0,
        'birthName': 'unknown',
        'birthLocation': 'unknown'
    },
     'eminem': {
        'age': 52,
        'birthName': 'Marshall Bruce Mathers III',
        'birthLocation': 'Saint Joeseph MO'
    }
}

app.get('/', (request, response)=>{
    response.sendFile(__dirname + '/index.html')
})

/*
get the '/', trying to get information from the server. get request

*/

app.get('/main.js', (request, response)=>{
    response.sendFile(__dirname + '/main.js')
})

app.get('/style.css', (request, response)=>{
    response.sendFile(__dirname + '/style.css')
})

app.get('/api/:name',(request,response)=>{
    const rapperName = request.params.name.toLowerCase() //request.params   // { name: 'eminem' } -> with .name // 'eminem'



    if( rappers[rapperName] ){
        response.json(rappers[rapperName])
    }else{
        response.json(rappers['unknown'])
    }
    
})

app.listen(process.env.PORT || PORT, ()=>{
    console.log(`The server is now running on port ${PORT}! Betta Go Catch It!`)
})

