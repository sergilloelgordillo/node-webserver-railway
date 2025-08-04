const http = require('http');
http.createServer((req, res)=>{
    console.log(req);
    res.setHeader('Content-Disposition','attachment; filename=lista.csv');
    res.writeHead(200,{'Content-Type':'application/csv'});
    // const persona = {
    //     id:1,
    //     nombre:'Sergio'
    // }
    // res.write(JSON.stringify(persona));
    res.write('id, nombre\n');
    res.write('1, sergio\n');
    res.write('2, victoria\n');
    res.write('3, pancholin\n');
    res.end();
})
.listen(8080);
console.log('Escuchando en el puerto',8080);

