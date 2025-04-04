// async function fetchData() {
//     return "Hello, World!";
// }

const { resolve } = require("superagent/lib/request-base");

// fetchData().then(data => console.log(data)); // Output: Hello, World!

// async function fetchData() {
//     let promise = new Promise((resolve) => {
//         setTimeout(()=>resolve("Data received!"),2000)
//     })
//     let result = await promise;
//     console.log(result);
// }

// fetchData().then(data => console.log(data)); // Output: Hello, World!

// async function fetchData() {
//     try {
//         let response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
//         let data = await response.json;
//         console.log(data);
//     } catch (err){
//         console.log("Error: ", err);
//     }
// }
// fetchData();

async function fetchData() {
    let p1 = fetch('https://jsonplaceholder.typicode.com/posts/1').then(res=>res.json());
    let p2 = fetch('https://jsonplaceholder.typicode.com/posts/1').then(res => res.json());

    let results = await Promise.all([p1, p2]);
    console.log(results);
    
}
fetchData();