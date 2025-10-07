var http = require('http')
var path = require('path')
var url = require('url')
var sqlite3=require('sqlite3').verbose();
const db = new sqlite3.Database('mydb.sqlite')
var server=http.createServer(function(req,res){
    var reqpathname = url.parse(req.url,true).pathname
    var catid=0
    var page =0
    var strpage =''
    var perpage = 5
    console.log(req.method +' '+url.parse(req.url,true).path)
    if (!(req.method === "GET")) {
        res.end(
            JSON.stringify({
                "success": false, 
                "error": 400,
                "message": "bad request"
            })
        )
        return
    }
    if (reqpathname.toLowerCase() == '/categories') {
        var catres ={categories:{}}
        db.all('select * from categories',[],(err,rows)=>{
            try {
                if (err) {
                    throw err;
                } 
            } catch (error) {
                res.end(JSON.stringify({
                    "success": false, 
                    "error": 500,
                    "message": "internal server error"
                }))
                return
            }
            
            
            rows.forEach((row)=>{
                
                catres.categories[row.id] = row.type
            })
            
            res.end(JSON.stringify(catres))
        })
        
        
    } else if(reqpathname.match(/^(\/cateGories)\/(?<catid>[0-9]+)\/(questions)$/i) ){
        var category = reqpathname.slice(12,13)
        var resobj ={'questions':null,'totalQuestions':0

    }
        var regxgroup =reqpathname.match(/^(\/cateGories)\/(?<catid>[0-9]+)\/(questions)$/i).groups.catid
        db.all(`select * from questions`,[],(err,rows)=>{
            try {
                if (err) {
                    throw err;
                } 
            } catch (error) {
                res.end(JSON.stringify({
                    "success": false, 
                    "error": 500,
                    "message": "internal server error"
                }))
                return
            }
            
            resobj.totalQuestions=rows.length
            
        })
        db.all(`select * from questions where category=${regxgroup}`,[],(err,rows)=>{
            try {
                if (err) {
                    throw err;
                } 
            } catch (error) {
                res.end(JSON.stringify({
                    "success": false, 
                    "error": 500,
                    "message": "internal server error"
                }))
                return
            }
            if (rows.length === 0) {
                res.end(JSON.stringify({
                    "success": false, 
                    "error": 400,
                    "message": "bad request"
                }))
                return
            }
            
            /* rows.forEach((row)=>{
                console.log(row.id,row.type)
            }) */
            resobj.questions =rows
            
            res.end(JSON.stringify(resobj))
        })
    }
    else if(reqpathname.match(/^(\/questions)\/(?<id>[0-9]+)$/i) ){
        
        
        
        var category = reqpathname.slice(11)
        var resobj = {'questions':null}
        var regxgroup =reqpathname.match(/^(\/questions)\/(?<id>[0-9]+)$/i).groups.id
        
        db.all(`select * from questions where id=${regxgroup} `,[],(err,rows)=>{
            if (err) {
                throw err;
                res.end(JSON.stringify({
                    "success": false, 
                    "error": 500,
                    "message": "internal server error"
                }))
                return
            }
            
            if (rows.length === 0) {
                res.end(JSON.stringify({
                    "success": false, 
                    "error": 400,
                    "message": "bad request"
                }))
                return
            }
            
            /* rows.forEach((row)=>{
                console.log(row.id,row.type)
            }) */
            resobj.questions=rows
            res.end(JSON.stringify(resobj))
        })
    }
    
    else if(reqpathname.match(/^(\/questions)\/(?<strpage>page)\/(?<page>[0-9]+)$/i) ){
        
        
        var resobj={
            'questions': null,
            'totalQuestions': 0,
            'categories':{}
        }
        db.all('select * from categories',[],(err,rows)=>{
            if (err) {
                throw err;
            }
            
            rows.forEach((row)=>{
                
                resobj.categories[row.id] = row.type
            })
            
            
        })
        var category = reqpathname.slice(11)
        /* console.log(category)
        console.log(typeof Number(category))
        console.log('page'+page)
        
        var id = Number(category) 
        console.log(id) */
        var regxgroup =reqpathname.match(/^(\/questions)\/(?<strpage>page)\/(?<page>[0-9]+)$/i).groups.page
        //console.log('regxgroup'+regxgroup)
        try {
            db.all(`select * from questions  `,[],(err,rows)=>{
                try {if (err) {
                    throw err;
                    
                }
                    
                } catch (error) {
                    res.end(JSON.stringify({
                        "success": false, 
                        "error": 500,
                        "message": "internal server error"
                    }))
                    return
                }
                
                var start = (regxgroup * perpage) - perpage 
                var end = (regxgroup * perpage)  
                var pagerows = rows.slice(start,end)
                resobj.questions = pagerows
                //console.log(pagerows)
                if (pagerows.length === 0) {
                    res.end(JSON.stringify({
                        "success": false, 
                        "error": 400,
                        "message": "bad request"
                    }))
                    return
                }
                resobj.totalQuestions=rows.length
                /* rows.forEach((row)=>{
                    console.log(row.id,row.type)
                }) */
                res.end(JSON.stringify(resobj))
            })
        } catch (error) {
            res.end(JSON.stringify({
                "success": false, 
                "error": 500,
                "message": "internal server error"
            }))
            return
        }
        
    }
    else{
        res.end(JSON.stringify({
            "success": false, 
            "error": 404,
            "message": "Not found"
        }))
        return
    }
})
server.listen(3000)
