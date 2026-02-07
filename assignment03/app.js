// -------------------------------------------Assignment-03------------------------------------------------
// ----------------------------------------------chapter 14-16---------------------------------------------

// Question:1-2-----------------------------
// var studentname =[];


// Question:03-----------------------string array-------------------------

// var Names = ["ali","Ahmed","hassan","usman"];

// Question:04---------------------------Number Array------------------------
// var numbers = [2,4,6,8,10];

// Question:05-----------------------------Boolean array-----------------------

// var Bolean = [true,false,false,true];


// Question:06-----------------------------Mixed Array----------------------------

// var mixArray = ["karachi","lahore",2,4,6,true,false];

// Question:07-------------------------------Qualification-----------------------------

// var qualifications = ["SSC","HSC","BCS","BS","BCOM","MS","M.PHIL","PHD"];

// document.write("<h1>Qualifications:</h1>"+`<ol>
//     <li>${qualifications[0]}</li>
//     <li>${qualifications[1]}</li>
//     <li>${qualifications[2]}</li>
//     <li>${qualifications[3]}</li>
//     <li>${qualifications[4]}</li>
//     <li>${qualifications[5]}</li>
//     <li>${qualifications[6]}</li>
//     <li>${qualifications[7]}</li>
    
//     </ol>`);

// Question:08---------------------------------student percentge------------------------------

// var students = ["Michael","John","Tony"];
// var studentsMakrs = [320,230,480];

// var percentge = [studentsMakrs[0]*100/500,studentsMakrs[1]*100/500,studentsMakrs[2]*100/500];

// document.write("score of ",students[0]," is ", studentsMakrs[0],". Percentage: ",percentge[0],"<br>");
// document.write("score of ",students[1]," is ", studentsMakrs[1],". Percentage: ",percentge[1],"<br>");
// document.write("score of ",students[2]," is ", studentsMakrs[2],". Percentage: ",percentge[2]);

// Question:09------------------------------------------


// var colors = ["red","blue","orange","yellow","purple"];

// document.write(`${colors}`);

// 9-a)

// var colorInput = prompt("What color do you want to add to the beginning of the array?");
//  colors.unshift(colorInput);

// document.write(`${colors}`);

// 9-b)

// var colorInput = prompt("What color do you want to add to the end of the array?");
//  colors.push(colorInput);

// document.write(`${colors}`);


// 9-c)


// var colorInput = prompt("Addd two or more colors to thre beginning of the array.");
//  colors.unshift(colorInput);

// document.write(`${colors}`);

// 9-d)

// document.write(`orignal array = ${colors} <br>`)
// colors.shift();
// document.write(` ${colors}`);


// 9-e)

// document.write(`orignal array = ${colors} <br>`)
// colors.pop();
// document.write(` ${colors}`);

// 9-f)

// document.write("<h1>Add new colors in Array:</h1> ");

// var colorInput = prompt("Add new colors in Array.");
// var startingValue = +prompt("Enter starrting value where you want to add color.");
// var delValue = +prompt("Add value where you want to delete index.");

// colors.splice(startingValue,delValue,colorInput);

// document.write("<h3>",colors,"</h3");

// 9-g)

// document.write("<h1> Index number you want to delete from  Array:</h1> ");
//  var startingValue = +prompt("Enter starrting value where you want to delete color.");
// var delValue = +prompt("Add value where you want to delete index.");
// colors.splice(startingValue,delValue);

// document.write(colors);

// Question:10-------------------------------ascending order----------------------------------------------

// var num =  [320,230,480,120];
// document.write("<h3>Score of students: ",num ,"</h3>");
// num.sort()

// document.write("<h3>Ordered Score of students: ",num ,"</h3>");

// Question:11------------------------Aray copy----------------------------------------------------------

// var cities = ["Karachi","Lahore","Islamabad","Quetta","Peshawar"];
// document.write("Cities list:<br>",cities);

//  var selectedCities = cities.slice(2,4);
// document.write("<br>Selected Cities list:<br>",selectedCities);

// Question:12-------------------------------string-------------------------------------------------

// var arr = ["This","is","my","cat"];
// document.write("<h2> Array:<br>",arr,"</h2>");

// var sting = arr.join(" ");
// document.write("<h2> String:<br>",sting,"</h2>");

// Question:13--------------------------FIFO---------------------------------------------------

// var decives = ["keyboard","mouse","printer","monitor"];

// document.write(`<h2> Out:<br>${decives[0]}<br>
//                 Out:<br>${decives[1]}<br>
//                 Out:<br>${decives[2]}<br>
//                 Out:<br>${decives[3]} </h2>`)


// Question:14-------------------------LIFO--------------------------------------------------


// var decives = ["keyboard","mouse","printer","monitor"];

// document.write(`<h2> Out:<br>${decives[3]}<br>
//                 Out:<br>${decives[2]}<br>
//                 Out:<br>${decives[1]}<br>
//                 Out:<br>${decives[0]} </h2>`)


// Question:15--------------------------------Dropdown-------------------------------------

// var companies =["Apple","Samsung","Motorola","Nokia","Sony","Haier"];

// document.write(`<select>
//   <option>${companies[0]}</option>  
//   <option>${companies[1]}</option>
//   <option>${companies[2]}</option>
//   <option>${companies[3]}</option>
//   <option>${companies[4]}</option>
// </select>`)







