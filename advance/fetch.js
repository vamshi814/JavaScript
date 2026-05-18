let ConfigureURL = fetch("https://jsonplaceholder.typicode.com/posts/1"); //resources | URI | API

// console.log(ConfigureURL);

let outputResult = ConfigureURL.then((result)=>{
    //result.json()
    return result.json();
}).then((result2)=>{
    console.log(result2);
})
// console.log(outputResult);

// let ConfigureURL2 = fetch("https://api.firstamedu.com/api/api/class/AllClassesByState/California");
// ConfigureURL2.then((x)=>{
//     console.log(x.json());
//     return x.json();
// }).then((y)=>{
//    console.log(y);
// });