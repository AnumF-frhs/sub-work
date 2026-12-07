//#1 Asynchronous JS
//*notes*
//Async JS
//governs how we perform tasks which takes some time to complete.
//ex: getting data from a database
//start smth new

//synchronous JS
// JS can run 1 statement at a time (top to bottom)
//ex: 
//console.log("line one");
//console.log("line two");
//console.log("line three");

//single threaded language

// console.log(1);
// console.log(2);


// setTimeout(() => {

// console.log('callback function fired');
// }, 2000);

// //will start when the file runs, wait 2 seconds, and then finish later
// // by firing the callback function


// console.log(3);
// console.log(4);

//DONE!


//#2 HTTP Requests

//*notes*
//used to get data from another server
//we make requests to api endpoints
//ex of api: spotify!

//json placeholder website gives examples of apis
//mdn web docs website


// const request = new XMLHttpRequest();
// //request sent to browwser to get data

// request.addEventListener('readystatechange', () => {
//     // console.log(request.readyState);
//     if (request.readyState === 4) {
//         console.log(request.responseText);
//         //should look like a giant array in the console!
//     }
// })

// request.open('GET', 'https://jsonplaceholder.typicode.com/todos/')
// request.send(); //sends request to the server

//takes 2 argument/ 1st one is a strong ('GET') --> request we want to make
//2nd one is the endpoint where we want to get data from. ('url')

//DONE!

//#3 Status Codes
//this video is a continuation of #2!

// const request = new XMLHttpRequest();
// //request sent to browwser to get data

// request.addEventListener('readystatechange', () => {
//     // console.log(request.readyState);
//     if (request.readyState === 4 && request.status === 200) { 
//         console.log(request.responseText);
//         //should look like a giant array in the console!
//     } else if(request.readyState === 4) {
//         console.log('Could not fetch the data'); //:(

//     }
// })

// request.open('GET', 'https://jsonplaceholder.typicode.com/todos/')
// //if endpoint is wrong, request will come back as an error code. (no access to response) -->404 error!
// request.send(); //sends request to the server

//~ 100-200 status codes : success
//~ 400-500 status codes: error
//DONE!

//#4 Callback Functions


// const getTodos = () => {

//     //getTodos is our function

//     const request = new XMLHttpRequest();

// request.addEventListener('readystatechange', () => {

//     if (request.readyState === 4 && request.status === 200) { 
//         callback(undefined, request.responseText);
//         //data = responseText
     
//     } else if(request.readyState === 4) {
//        callback('could not fetch data', undefined);
//        //callback replaces the console.log

//     }
// })





// request.open('GET', 'https://jsonplaceholder.typicode.com/todos/')
// request.send(); 

// }


// console.log(1);
// console.log(2);

// getTodos((err, data) => { //first argument is error, second is data
// console.log('callback fired');
// //even if we have an error, callback will still be fired.
// if (err) {
//     console.log(err);
// } else {
//     console.log(data);
// }
//callback is the response, what shows 




// });
// //start process and then finish later (at the end/bottom of console);
// console.log(3);
// console.log(4);

//DONE!

//#5 Using JSON Data

//JSON looks like an array of strings in the console.
//strings that look like JS objects


const getTodos = () => {

    //getTodos is our function

    const request = new XMLHttpRequest();

request.addEventListener('readystatechange', () => {

    if (request.readyState === 4 && request.status === 200) { 
        const data = JSON.parse(request.responseText) //takes adjacent string and then convert string it into JS objects that can be easily used.
        //data turns into array
        callback(undefined, data); 
     
    } else if(request.readyState === 4) {
       callback('could not fetch data', undefined);
  
    }
})





request.open('GET', 'todos.json') //now we see json in the console!
request.send(); 

}


console.log(1);
console.log(2);

getTodos((err, data) => { 
console.log('callback fired');

if (err) {
    console.log(err);
} else {
    console.log(data); //array of JS objects in the console...
}





});

//all keys have to go in double quotes in json files!!!!!
















