// Async/Await in JavaScript allows you to write asynchronous code in a clean, synchronous-like manner, making it easier to read, understand, and maintain while working with promises.

// async functions always return a Promise.
// await pauses execution until the Promise is resolved or rejected.
// Improves readability compared to .then() and .catch() chaining.
// Makes error handling simpler using try...catch.
// Ideal for managing complex asynchronous flows in a structured way.
////////////////ex1
async function fetchData() {
    try {
        // Simulated API response (mock data)
        const response = await Promise.resolve({
            json: async () => ({
                userId: 1,
                id: 1,
                title: "Sample Post",
                body: "This is mock data for async/await demonstration",
            }),
        });

        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.error("Error fetching data:", error);
    }
}
fetchData();
/*syntax   
async function functionName() {
  try {
    const result = await someAsyncFunction();
    console.log(result);
  } catch (error) {
    console.error("Error:", error.message);
  }
}
*/
// Async Function
// Async functions let us write promise-based code in a synchronous-looking way, improving readability while keeping the execution non-blocking. An async function always returns a Promise—if it returns a non-promise value, JavaScript automatically wraps it in a resolved Promise.

// Makes asynchronous code easier to read and maintain
// Does not block the main execution thread
// Always returns a Promise
// Non-promise return values are auto-wrapped in Promise.resolve()
// Works seamlessly with await for handling promises

// Await Keyword
// The await keyword pauses the execution of an async function until a Promise is resolved or rejected. It can only be used inside an async function, making asynchronous code easier to read and manage.

// Used to wait for a Promise to settle.
// Can only be used inside async functions.
// Prevents callback and .then() chaining.
// Makes asynchronous code cleaner and more readable.
// Supports error handling with try...catch.
const getData = async () => {
    let y = await "Hello World";
    console.log(y);
}

console.log(1);
getData();
console.log(2);

// The async keyword transforms a regular JavaScript function into an asynchronous function, causing it to return a Promise.
// The await keyword is used inside an async function to pause its execution and wait for a Promise to resolve before continuing.

///////////////////////////////////////////////////////////////////////////////////////////////
// you have to keep in mind await is powerful
//async key word which tells that its asynchourms function means asynchors call
// async always returns the promise
//shall we implment real promise??? yes

///////////////////////////////////////////////////////////////////////

async function getAuthorDetails() {
    return new Promise((resolve, reject) => {
        let author = "Rabindranath Tagore";
        //let author;
        if (author) {
            resolve(author);
        } else {
            reject("Author is undefined or null or something issue is their....");
        }
    });
}
//console.log(getAuthorDetails);// function wil print
let author = getAuthorDetails();
//console.log(author);   // promise
author
    .then((authorname) => {
        console.log(authorname);
        document.writeln(authorname);
    })
    .catch((rejectedMessage) => {
        document.writeln(rejectedMessage);
    });
//////////////////////////////////////////////////////////////////////////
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
