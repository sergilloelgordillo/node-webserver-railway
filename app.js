require('dotenv').config();
const express = require('express');
const hbs = require('hbs');
const app = express()
const port = process.env.PORT;
//ahora tenemos que decirle a express hey yp voy a necesitar este templeated engine
//cuando yo te diga rederiza algo utiliza handlebars
//TODO:require('hbs')
app.set('view engine','hbs');
hbs.registerPartials(__dirname + '/views/parciales');
//servir contenido estatico
app.use(express.static('public'));

app.get('/',(req,res)=>{
    res.render('home',{
        nombre:'Loyas Sun Market',
        negocio:'Grosery store'
    });
})
app.get('/generic',(req,res)=>{
    res.render('generic',{
        nombre:'Loyas Sun Market',
        negocio:'Grosery store'
    });
})
app.get('/elements',(req,res)=>{
    res.render('elements',{
        nombre:'Loyas Sun Market',
        negocio:'Grosery store'
    });
})
app.get('*',(req,res)=>{
    res.sendFile(__dirname + '/public/404.html');
})
app.listen(port,()=>{
    console.log(`Este Ejemplo app esta escuchando en http://localhost:${port}`);
    
});