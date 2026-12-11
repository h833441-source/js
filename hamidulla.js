let count = 0

const timer = setInterval(() =>{
    count++;

    console.log(count);

    if (count === 5) {
        clearInterval(timer)
    }
    
}, 1000)