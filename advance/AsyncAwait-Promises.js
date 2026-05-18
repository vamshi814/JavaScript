// Using Promise with async / await (MOST IMPORTANT)
// What is async?
// Makes a function return a Promise automatically
// Async functions let us write promise-based code in a synchronous-looking way, improving readability while keeping the execution non-blocking. An async function always returns a Promise—if it returns a non-promise value, JavaScript automatically wraps it in a resolved Promise.
// What is await?
// Pauses execution until Promise resolves
// The await keyword pauses the execution of an async function until a Promise is resolved or rejected. It can only be used inside an async function, making asynchronous code easier to read and manage.


function delayFunction() {
    return new Promise(() => {
        console.log("wait for 10 sec");
        setTimeout(() => {
            console.log("Delayed Function executed!!!!");
            resolve();
        }, 10000);
    });
}
async function getFunction() {
    console.log("Statement 1 printed");
    console.log("Statement 2 printed");
    await delayFunction().then((result) => {
        console.log(result);
    });
}
getFunction();