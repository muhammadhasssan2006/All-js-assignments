// ----------------------------chapter 31-34-------------------------------------------
// Question:01:-

// var date = new Date();
// console.log(date);


// Question:02:-

// var date = new Date();
// var month = ["January", "February", "March"," April"," May"," June"," July"," August", "September", "October", "November",  "December"];
// console.log("Current month: ",month[date.getMonth()]);


// Question:03:-

// var date = new Date();
// var dayOfWeek = ["sunday","monday","tuesday","wednesday","thursday","friday","saturday"]
// var shortForm = dayOfWeek[date.getDay()].slice(0,3);
// console.log("Current Day: ",shortForm);

// Question:04:-

// var date = new Date();
// var  dayOfWeek = date.getDay();

// if(dayOfWeek === 0 || dayOfWeek === 6){
//     console.log("It's Fun Day")
// }
// else{
//     console.log("Its Working day");
    
// }



// Question:05:-


// var date = new Date();
// var dayOfMonth = date.getDay();

// if(dayOfMonth <= 15){
//     console.log("First Fifteen Days of th Month");
    
// }
//  else
// {
//     console.log ("Last days of the month");
// }


// Question:06:-


// var date = new Date();
// var milisec = date.getTime()
// var min = milisec/(1000*60);
// document.write(date," <br>Miliseconds since 1970: ",milisec,"<br>Minutes since 1970: ",min);


// Question:07:-


// var date = new Date();
// var hour = date.getHours();

// if (hour >= 0 || hour <= 12){
//     console.log("Its AM");
    
// }
// else{
//     console.log("Its PM");

// }



// Question:08:-

// var laterDate = new Date("December , 31 2020");
// console.log("Later Date: ",laterDate);


// Question:09:-

// var lastRamdan = new Date("Mar , 1 2025");
// var ramdanMilisec = lastRamdan.getTime();
// var CurrentDate = new Date();
// var currentMilisec = CurrentDate.getTime()
// var diff = currentMilisec-ramdanMilisec;
// var days = diff / (1000 * 60 * 60 * 24)
// days = Math.floor(days)
// console.log(days);


// Question:10:-


// var beginOf2015 = new Date("january , 1 2015");
// var milisec2015 = beginOf2015.getTime();
// var CurrentDate = new Date();
// var currentMilisec = CurrentDate.getTime();
// var diff = currentMilisec - milisec2015;
// var seconds = diff / (1000  );
// seconds = Math.floor(seconds)

// console.log(seconds," seconds had passed since the begning of 2015");



// Question:11:-

// var date = new Date();
// console.log("current date:",date);
// var newTime = date.setHours()
// console.log(newTime);



// Question:12:-


// var currentDate = new Date()
// var year = new Date()
// year.setFullYear(1925)
// alert(`TODAY : ${currentDate} \n 100 years Back : ${year}`)
// console.log(year);
 
 

// Question:13:-


// var age = +prompt("Enter your age");
// var currentYear = new Date().getFullYear();
// var Byear = currentYear-age;
// console.log("Your birth yaear is ",Byear);


// Question:14:-
// var numOfUnits = 410;
// var chargePerUnit = 16;
// var  totalBill = numOfUnits*chargePerUnit;
// var latefee = totalBill+350;



// document.write(`<h1>K-Electric Bill</h1> 
//     Customer Name: <b>ABC Customer</b><br>
//     Month: <b>February</b><br>
//     Number of units: <b>410</b><br>
//     Charges per units: <b>16</b><br><br>
//     Net Amount Payable (within Due Date): <b>${totalBill}</b> 
//     Late payment surcharge: <b>350</b><br><br>
//     Gross Amount Payable (after Due Date): <b>${latefee}</b>


//     `)

















