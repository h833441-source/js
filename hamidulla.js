const names = ["Ali", "Vali","Sardor","Bexruz"]
const result = names.find((name) =>{
    return name === "Ali"
})
console.log(result);




const fruits = ["Grape", "Apple","Mango", "Orange"]

const result_fruits = fruits.findIndex((friut) =>{
    return friut === "Mango"
})
console.log(result_fruits);




const numbers = [10, 15, 20, 30]
const result_num = numbers.find((number) =>{
    return number > 15
})
console.log(result_num);
