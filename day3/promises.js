const myPromise = new Promise((resolve, reject) => {
    let age = 10;

    if(age >= 18){
        resolve("Eligible for vote");
    }
    else{
        reject("Not eligible for vote");
    }
});

console.log(myPromise);

const resolvePromise = async () => {

    try{
        const msg = await myPromise;
        console.log(msg);
    }
    catch(error){
        console.log(error);
    }

}

resolvePromise();