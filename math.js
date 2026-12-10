function addition(a,b){
    return (a+b)
}

function sub(a,b){
    return (a-b)
}

function mul(a,b){
    return (a*b)
}
function div(a,b){
    return (a/b)
}

const cat = require('cat-me')

console.log(cat());

// module.exports=
//     {addition}

module.exports= {addition,sub,mul,div}



