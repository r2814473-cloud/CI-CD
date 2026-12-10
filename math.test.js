

// const add = require('./math')
const {addition,sub,mul,div}= require('./math');

// test('checking the addition function',()=>{
//     expect(add(10,20)).toBe(30);
// })
test('checking the addition function',()=>{
    expect(addition(10,20)).toBe(30);
})


test('checking the subtraction function',()=>{
    expect(sub(30,20)).toBe(10);
})
test('checking the multiplication function',()=>{
    expect(mul(10,20)).toBe(200);
})

test('checking the division function',()=>{
    expect(div(20,10)).toBe(2);
})

