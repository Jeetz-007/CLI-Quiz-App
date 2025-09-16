// Quiz data as Array of Objects

// let questions = [
//   {
//     question: "Which of the following is NOT a JavaScript data type?",
//     options: ["String", "Boolean", "Undefined", "Character"],
//     answer: "Character"
//   },
//   {
//     question: "What will typeof null return in JavaScript?",
//     options: ["object", "null", "undefined", "number"],
//     answer: "object"
//   },
//   {
//     question: "Which company developed JavaScript?",
//     options: ["Microsoft", "Netscape", "Sun Microsystems", "Oracle"],
//     answer: "Netscape"
//   },
//   {
//     question: "What does === operator do in JavaScript?",
//     options: ["Compares only values", "Compares values and types", "Assigns values", "Converts types automatically"],
//     answer: "Compares values and types"
//   },
//   {
//     question: "What is the output of console.log(2 + '2')?",
//     options: ["4", "22", "NaN", "Error"],
//     answer: "22"
//   },
//   {
//     question: "Which of the following is used to declare a constant in JavaScript?",
//     options: ["var", "let", "const", "define"],
//     answer: "const"
//   },
//   {
//     question: "What is the default value of an uninitialized variable in JavaScript?",
//     options: ["null", "undefined", "0", "false"],
//     answer: "undefined"
//   },
//   {
//     question: "Which method is used to convert a JSON string into a JavaScript object?",
//     options: ["JSON.parse()", "JSON.stringify()", "parse.JSON()", "Object.parse()"],
//     answer: "JSON.parse()"
//   },
//   {
//     question: "What will Boolean('false') return?",
//     options: ["false", "true", "'false'", "undefined"],
//     answer: "true"
//   },
//   {
//     question: "Which of these is NOT a JavaScript loop structure?",
//     options: ["for", "foreach", "while", "do...while"],
//     answer: "foreach"
//   }
// ];



// Org Code

// let options = null;
// let q_a = new Map([
//     ["Which of the following is NOT a JavaScript data type?","Character"],
//     ["What will typeof null return in JavaScript?","Object"],
//     ["Which company developed JavaScript?","Netscape"],
//     ["What does === operator do in JavaScript?","Compares values and types"],
//     ["What is the output of console.log(2 + '2')","22"],
//     ["Which of the following is used to declare a constant in JavaScript?","Const"],
//     ["What is the default value of an uninitialized variable in JavaScript?","Undefined"],
//     ["Which method is used to convert a JSON string into a JavaScript object?","JSON.parse()"],
//     ["What will Boolean('false') return?","True"],
//     ["Which of these is NOT a JavaScript loop structure?","foreach"],
// ]);


const prompt = require("prompt-sync")();
let user_score = 0;

// Storing questions , options and answer as key-value pairs in Map()
let quizData = new Map([
  ["Which of the following is NOT a JavaScript data type?", {
      options: ["String", "Boolean", "Undefined", "Character"],
      answer: "Character"
  }],
  ["What will typeof null return in JavaScript?", {
      options: ["object", "null", "undefined", "number"],
      answer: "object"
  }],
  ["Which company developed JavaScript?", {
      options: ["Microsoft", "Netscape", "Sun Microsystems", "Oracle"],
      answer: "Netscape"
  }],
  ["What does === operator do in JavaScript?", {
      options: ["Compares only values", "Compares values and types", "Assigns values", "Converts types automatically"],
      answer: "Compares values and types"
  }],
  ["What is the output of console.log(2 + '2')", {
      options: ["4", "22", "NaN", "Error"],
      answer: "22"
  }],
  ["Which of the following is used to declare a constant in JavaScript?", {
      options: ["var", "let", "const", "define"],
      answer: "const"
  }],
  ["What is the default value of an uninitialized variable in JavaScript?", {
      options: ["null", "undefined", "0", "false"],
      answer: "undefined"
  }],
  ["Which method is used to convert a JSON string into a JavaScript object?", {
      options: ["JSON.parse()", "JSON.stringify()", "parse.JSON()", "Object.parse()"],
      answer: "JSON.parse()"
  }],
  ["What will Boolean('false') return?", {
      options: ["false", "true", "'false'", "undefined"],
      answer: "true"
  }],
  ["Which of these is NOT a JavaScript loop structure?", {
      options: ["for", "foreach", "while", "do...while"],
      answer: "foreach"
  }]
]);    


console.log()
console.log("Welcome to Programming Quiz ! 😎")
console.log("Failing to answer or Typo =  -0.25 marking");
console.log("All the best champ..!!")
console.log()

for(let[question,data] of quizData){
    console.log(`${question}`)

    // since the key has object as value we use .foreach() to access its properties
    // Displays options
    data.options.forEach((opt,i)=>{
        console.log(`${i+1}. ${opt}`)
    })

    let user_input = prompt("Enter your choice(1-4) : ").trim();

    // taking input as an integer
    // checking whether it is in options
    let chosen_answer = data.options[parseInt(user_input) - 1];

    // This 'if' block gets executed when user types any key other than integer(1-4)
    if(!chosen_answer){
        console.log("Invalid choice, counted as wrong.");
    }

    else if( chosen_answer && chosen_answer.toLowerCase() === data.answer.toLowerCase()){
        user_score = user_score + 1
    }
    else{
        user_score = user_score - 0.25
    }
    console.log("-----------")
}

console.log()

console.log(`Your Score : ${user_score}`)
if(user_score === quizData.size){
    console.log("Great Work Buddy ❤️")
    console.log("You are a JS Champ!")
}

else if(user_score>=7){
    console.log("Great job 🤪")
    console.log("You are almost there")
}

else if(user_score>=5){
    console.log("Not Bad 🙂")
    console.log("Keep Practicing!")
}
