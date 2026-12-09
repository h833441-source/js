const fruits = ["Banana" , "Orange", "Grape", "Strawberry", "Apple"]
const result = fruits.some((fruit) => {
    return fruit.startsWith("B");
});
console.log(result);


const fruitss = ["Banana" , "Orange", "Grape", "Strawberry", "Apple"]
const result1 = fruitss.every((fruit) => {
    return fruit.startsWith("A");
});
console.log(result1)

const fruitsss = ["Banana" , "Orange", "Grape", "Strawberry", "Apple"]
const result2 = fruitsss.some((fruit) => {
    return fruit.startsWith("Orange");
});
console.log(result2)

const numbers = [5, 10, 15, 20, 25, 30, 35, 40, 45]
const result3 = numbers.some((num) =>{
    return num > 40
})
console.log(result3);

const numberss = [5, 10, 15, 20, 25, 30, 35, 40, 45]
const result4 = numberss.every((num) =>{
    return num > 10
})
console.log(result4);

const numbersss = [5, 10, 15, 20, 25, 30, 35, 40, 45]
const result5 = numbersss.some((num) =>{
    return num = 15
})
console.log(result3);