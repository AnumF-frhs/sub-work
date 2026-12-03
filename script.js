//#1 Asynchronous JS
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

console.log(1);
console.log(2);


setTimeout(() => {

console.log('callback function fired');
}, 2000);

//will start when the file runs, wait 2 seconds, and then finish later
// by firing the callback function


console.log(3);
console.log(4);




//#2 HTTP Requests








