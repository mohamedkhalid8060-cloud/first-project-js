// num 1

// var num=window.prompt("enter your number")
// console.log(num);


// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// num2

// var num=window.prompt("enter your number")
// if(num%3==0 && num%4==0){
//     console.log("yes")
// }else{
//     console.log("no")
// }

// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// num3

// var num1 =Number (window.prompt("enter your first number"))
// var num2 = Number (window.prompt("enter your secand number"))

// if (num1==num2){
//     console.log("two number is samilar")
// }
// else if(num2>num1)
// {
//     console.log(num2 + " " + "is grater")
// }else{
//    console.log (num1 + " " + "is grater" )
// }
    
// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// num4
 
// var num = Number (window.prompt("enter your  number"))

// if (num<0){
//     console.log("negtive")
// }else{
//      console.log("postive")
// }


  
// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// num5
 
// var num1 = Number(window.prompt("enter your first number"))
// var num2 = Number(window.prompt("enter your second number"))
// var num3 = Number(window.prompt("enter your third number"))

// var arr = [num1, num2, num3]
// console.log("Before sort:", arr)

// for (var i = 0; i < arr.length - 1; i++) {
//     for (var j = 0; j < arr.length - 1 - i; j++) {
//         if (arr[j] > arr[j + 1]) {
//             var temp = arr[j]
//             arr[j] = arr[j + 1]
//             arr[j + 1] = temp
//         }
//     }
// }

// console.log("After sort", arr)
// console.log("maxnunm" + arr[2])
// console.log("minnunm" + arr[0])

// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// num6

// var num = Number(window.prompt("enter your  number"))
//  if(num%2==0){
//     console.log("the num is even ")
//  }else{
//      console.log("the num is odd ")
//  }

// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// num7

// var char = window.prompt("enter your  char")
// char = char.toLowerCase()
// if(char=="a"||char=="e"||char=="i"||char=="o"||char=="u"){
//  console.log("vowel")
// }else{
//     console.log("consonant")
// }

// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// num8

// var num = Number(window.prompt("enter your  number"))
// for(i=1; i<=num ; i++){
//     console.log(i)
// }

// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// num9

// var num = Number(window.prompt("enter your  number"))
// for(i=2; i<=12 ; i++){
//     console.log(num*i)
// }

// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// num10

//  var num = Number(window.prompt("enter your  number"))
//  for(i=1; i<=num ; i++){
//    if(i%2==0){
//     console.log(i)
//    }
// }

// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// num 11

// var num1 = Number(window.prompt("enter your first number"))
// var num2 = Number(window.prompt("enter your second number"))

// console.log(num1**num2)

// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// num 11

// var num1 = Number(window.prompt("enter your first number"))
// var num2 = Number(window.prompt("enter your second number"))
// var num3 = Number(window.prompt("enter your third number"))
// var num4 = Number(window.prompt("enter your fourth number"))
// var num5 = Number(window.prompt("enter your fiveth number"))
// var total= num1+num2+num3+num4+num5
// console.log("total mark" + " " +  total)
// console.log("total mark" + " " +  total/5)
// console.log("total mark" + " " +  (total*100)/500)

// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// num 12

// var month = Number(window.prompt("Enter month number "))
// var days

// if (month == 1 || month == 3 || month == 5 || month == 7 || month == 8 || month == 10 || month == 12) {
//     days = 31
// } else if (month == 4 || month == 6 || month == 9 || month == 11) {
//     days = 30
// } else if (month == 2) {
//     days = "28 or 29"
// } else {
//     days = "Invalid month number"
// }

// console.log("Days in this month: " + days)

// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// num 13


// var physics = Number(window.prompt("Enter marks for Physics:"))
// var chemistry = Number(window.prompt("Enter marks for Chemistry:"))
// var biology = Number(window.prompt("Enter marks for Biology:"))
// var math = Number(window.prompt("Enter marks for Mathematics:"))
// var computer = Number(window.prompt("Enter marks for Computer:"))


// var total = physics + chemistry + biology + math + computer
// var percentage = (total / 500) * 100

// var grade

// if (percentage >= 90) {
//     grade = "A"
// } else if (percentage >= 80) {
//     grade = "B"
// } else if (percentage >= 70) {
//     grade = "C"
// } else if (percentage >= 60) {
//     grade = "D"
// } else if (percentage >= 40) {
//     grade = "E"
// } else {
//     grade = "F"
// }


// console.log("Total Marks: " + total)
// console.log("Percentage: " + percentage + "%")
// console.log("Grade: " + grade)


// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// num 14

// var month = Number(window.prompt("Enter month number (1-12)"))
// var days
// switch (month) {
//     case 1: case 3: case 5: case 7: case 8: case 10: case 12:
//         days = 31
//         break
//     case 4: case 6: case 9: case 11:
//         days = 30
//         break
//     case 2:
//         days = "28 or 29"
//         break
//     default:
//         days = "Invalid month number"
// }
// console.log("Days in this month: " + days)

// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// num 15
// var char = window.prompt("Enter an alphabet:").toLowerCase()
// switch (char) {
//     case 'a':
//     case 'e':
//     case 'i':
//     case 'o':
//     case 'u':
//         console.log(char + " is a vowel")
//         break
//     default:
//         console.log(char + " is a consonant")
// }

// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// num 16
// var num1 = Number(window.prompt("Enter first number:"))
// var num2 = Number(window.prompt("Enter second number:"))
// if (num1 > num2)
//     console.log(num1 + " is greater")
// else if (num2 > num1)
//     console.log(num2 + " is greater")
// else
//     console.log("Both numbers are equal")

// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// num 17
// var num = Number(window.prompt("Enter a number:"))
// switch (num % 2) {
//     case 0:
//         console.log(num + " is even")
//         break
//     default:
//         console.log(num + " is odd")
// }

// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// num 18
// var num = Number(window.prompt("Enter a number:"))
// switch (true) {
//     case (num > 0):
//         console.log(num + " is positive")
//         break
//     case (num < 0):
//         console.log(num + " is negative")
//         break
//     default:
//         console.log("The number is zero")
// }

// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// num 18
// var num1 = Number(window.prompt("Enter a number one:"))
// var char = window.prompt("Enter a operator:")
// var num2 = Number(window.prompt("Enter a numbe two:"))


// switch(char) {
//   case '+':
//     console.log(num1 + num2)
//     break
//   case '-':
//     console.log(num1 - num2)
//     break
//   case '*':
//     console.log(num1 * num2)
//     break
//   case '/':
//     console.log(num1 / num2)
//     break
//   default:
//     console.log('Invalid operator')
// }
