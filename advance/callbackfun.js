
function getUserData(callback) {
  setTimeout(() => {
    console.log("User data fetched");
    callback();
  }, 2000);
}

function showProfile() {
  console.log("Showing user profile");
}

getUserData(showProfile);


// Perfect question 👍
// Callbacks are one of those topics where **most people “use” them but don’t truly understand them**.
// Let’s go **deep, practical, and interview-ready**.
// ## 1️⃣ What EXACTLY is a Callback Function?

// A **callback function** is a function that is:

// > **passed as an argument to another function and executed later**

// Key idea 👉 **“I’ll call you back when my work is done.”**

// ### Simple core example

// ```js
// function greet(name, callback) {
//   console.log("Hi " + name);
//   callback();
// }

// function sayBye() {
//   console.log("Bye!");
// }

// greet("Vamsi", sayBye);
// ```

// 📌 Execution order:

// 1. `greet()` runs
// 2. Prints `Hi Vamsi`
// 3. Calls `sayBye()`

// ---

// ## 2️⃣ Why Callbacks Exist (VERY IMPORTANT)

// JavaScript is:

// * **Single-threaded**
// * **Non-blocking**

// That means:

// > Long tasks should NOT stop the program

// Callbacks allow:

// * Async operations
// * Event handling
// * Delayed execution

// 💡 Without callbacks, **JS would freeze the browser**

// ---

// ## 3️⃣ Synchronous Callback (Runs Immediately)

// ```js
// function calculate(a, b, operation) {
//   return operation(a, b);
// }

// function add(x, y) {
//   return x + y;
// }

// calculate(10, 20, add); // 30
// ```

// 📌 Callback runs **immediately**

// ### Real Use Case

// * Sorting
// * Filtering
// * Data transformation

// ---

// ## 4️⃣ Asynchronous Callback (Runs LATER ⏳)

// ```js
// setTimeout(function() {
//   console.log("Executed after 2 seconds");
// }, 2000);
// ```

// 📌 `setTimeout`:

// * Takes a callback
// * Executes it **after delay**

// ---

// ## 5️⃣ REAL WORLD ASYNC FLOW (IMPORTANT 🔥)

// ### Example: Fetch user data

// ```js
// function getUserData(callback) {
//   setTimeout(() => {
//     console.log("User data fetched");
//     callback();
//   }, 2000);
// }

// function showProfile() {
//   console.log("Showing user profile");
// }

// getUserData(showProfile);
// ```

// 📌 Output:

// ```
// User data fetched
// Showing user profile
// ```

// 👉 Profile shows **only after** data is fetched

// ---

// ## 6️⃣ Callback with Parameters

// ```js
// function downloadFile(fileName, callback) {
//   console.log("Downloading " + fileName);
//   callback(fileName);
// }

// downloadFile("resume.pdf", function(file) {
//   console.log(file + " downloaded");
// });
// ```

// 📌 Callback can receive data

// ---

// ## 7️⃣ Callback Inside Callback (Callback Hell 😈)

// ```js
// setTimeout(() => {
//   console.log("Step 1");

//   setTimeout(() => {
//     console.log("Step 2");

//     setTimeout(() => {
//       console.log("Step 3");
//     }, 1000);

//   }, 1000);

// }, 1000);
// ```

// 😵 Hard to:

// * Read
// * Debug
// * Maintain

// 📌 This problem is called **Callback Hell / Pyramid of Doom**

// ---

// ## 8️⃣ Real Project Example (Form → API → DB)

// ```js
// function validateForm(data, callback) {
//   if(data.email.includes("@")) {
//     callback(null, data);
//   } else {
//     callback("Invalid Email");
//   }
// }

// function saveToDB(data, callback) {
//   setTimeout(() => {
//     callback(null, "Saved Successfully");
//   }, 1000);
// }

// validateForm({ email: "test@gmail.com" }, function(err, validData) {
//   if(err) {
//     console.error(err);
//     return;
//   }

//   saveToDB(validData, function(err, result) {
//     if(err) {
//       console.error(err);
//       return;
//     }

//     console.log(result);
//   });
// });
// ```

// 📌 Error-first callback pattern
// 🔥 VERY IMPORTANT FOR NODE.JS INTERVIEWS

// ---

// ## 9️⃣ Error-First Callback Pattern (NODE STYLE)

// ```js
// callback(error, result);
// ```

// Example:

// ```js
// fs.readFile("data.txt", function(err, data) {
//   if(err) {
//     console.error(err);
//     return;
//   }
//   console.log(data.toString());
// });
// ```

// 📌 Always:

// * First parameter → error
// * Second → success data

// ---

// ## 🔟 Callbacks in Event Listeners (DOM)

// ```js
// button.addEventListener("click", function() {
//   console.log("Button clicked");
// });
// ```

// 📌 Browser calls your function **when event happens**

// ---

// ## 1️⃣1️⃣ Callbacks in Array Methods (REAL LIFE 🔥)

// ### `map`

// ```js
// const prices = [100, 200, 300];

// const gstPrices = prices.map(function(price) {
//   return price + price * 0.18;
// });
// ```

// ### `filter`

// ```js
// const ages = [12, 20, 17, 25];

// const adults = ages.filter(age => age >= 18);
// ```

// ### `forEach`

// ```js
// users.forEach(user => console.log(user.name));
// ```

// 📌 THESE ARE CALLBACKS TOO (Most ignored fact)

// ---

// ## 1️⃣2️⃣ Callback vs Normal Function

// | Aspect    | Normal Function | Callback         |
// | --------- | --------------- | ---------------- |
// | Called by | You             | Another function |
// | Timing    | Immediate       | Later            |
// | Use       | Logic           | Control flow     |

// ---

// ## 1️⃣3️⃣ Interview Traps ❌

// ❌ Thinking callback = async only
// ✔ Callbacks can be sync or async

// ❌ Forgetting error handling
// ✔ Always handle errors

// ❌ Deep nesting
// ✔ Use promises / async-await

// ---

// ## 1️⃣4️⃣ How Callback Evolved (Career Growth 📈)

// 1️⃣ Callbacks
// 2️⃣ Promises
// 3️⃣ Async / Await

// 👉 **Promises solve callback hell**

// ---

// ## 1️⃣5️⃣ Callback Mental Model (REMEMBER THIS)

// > “I don’t know WHEN my task will finish,
// > so I give you a FUNCTION to call AFTER it’s done.”

// ---

// ## 🎯 Final Interview Answer (Polished)

// > A callback function is a function passed as an argument to another function and executed later, often used to handle asynchronous operations like API calls, events, or timers. Callbacks enable non-blocking behavior in JavaScript but can lead to callback hell if overused, which is why promises and async/await were introduced.

// ---

// ## 🚀 What Next? (Highly Recommended)

// Choose ONE:
// 1️⃣ Callbacks → Promises (conversion explained)
// 2️⃣ Async/Await deep dive with real API
// 3️⃣ Event loop & callback queue (ADVANCED 🔥)
// 4️⃣ Node.js callbacks interview questions
// 5️⃣ Mini project using callbacks only

// Tell me the number and I’ll take you to **next level** 💯
