
// global function


clearOutput.onclick=function(){
    notification("Output is clear now","error");

    output.innerHTML = "";
}

function getFieldValue(fieldId){
    return document.getElementById(fieldId).value
}

function getRandomId(){
    return Math.random().toString(36).slice(2)
}



let emailFormate = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;

//---------------------------------

let users = [];

function User(firstName, lastName, email, dob){
    this.firstName = firstName;
    this.lastName = lastName;
    this.email = email;
    this.dob = dob;
}

User.prototype.calculateAge = function()
{
    let dob = new Date(this.dob);

    console.log('dob = ' + dob)

    let currentDate = new Date();

console.log('currentDate = ' + currentDate)

    let month_diff = currentDate.getTime() - dob.getTime()

    console.log('month_diff = ' + month_diff)

    let age_dt = new Date(month_diff)

    console.log('age_dt = ' + age_dt)

    let year = age_dt.getFullYear()

    console.log('year = ' + year)

    let age =year - 1970;

    console.log('age = ' + age)

    return age;
}


function handleSubmit (){

    event.preventDefault()

    let firstName = getFieldValue("firstName");
    let lastName = getFieldValue("lastName");
    let email = getFieldValue("email");
    let dob = getFieldValue("dob");
    
    firstName = firstName.trim()
    lastName = lastName.trim()
    email = email.trim()
    
    if(firstName.length <3){
        //  alert("Please enter your first name correctly.");
        notification("Please Enter Your Name Correctly","error"); 
        return;
    }
    if(!emailFormate.test(email)){
        notification("Please Enter Your E-mail Correctly","error");
        //  alert("Please enter your email correctly." );
        return;
    }
    if(!dob){
        
        notification("Please Enter Your Date of Birth Correctly","error")
        // alert("Please enter yout date of birth.");
        return;
    }
  
   
   //let user={
//firstName,
//lastName,
//email,
//dob,
   // }
    let user = new User(firstName, lastName, email, dob)

   
    users.push(user)
    notification("A new user has been successfully added","success")

    
}

function showTable(){

    if(!users.length){
        notification("There is not a singlr user Available.","error")
          //alert("There is no user to print.");
        return;
    }

    let tableStartingCode  = '<div class="table-responsive"> <table class="table ">'
    let tableEndingcode = '</table> </div>'
    let tableHead =  '<thead><tr> <th scope="col">#</th> <th scope="col">First Name</th> <th scope="col">Last Name</th> <th scope="col">Email</th> <th scope="col">Age</th> </tr> </thead>'

    let tableBody = ''
    for(let i = 0; i< users.length; i++){
        tableBody += '<tbody><tr><th scope="row">' + (i + 1) +'</th><td>' + users[i].firstName + '</td><td>' + users[i].lastName + '</td><td>' + users[i].email + '</td><td>' + users[i].calculateAge() + '</td></tr></tbody>'
    }

    let table= tableStartingCode + tableHead + tableBody  + tableEndingcode

   
   
   
    document.getElementById("output").innerHTML=table;
}



////////// Toastify function
function notification(msg,type)
{
let bgcolor;
switch(type) 
{
case "success":
    bgcolor ="linear-gradient(#000000,#0f9b0f)"
    break;
    case "error":
    bgcolor ="linear-gradient(#FF416C,#FF4B2B)"
    break;
    case "success":
    bgcolor ="#000"
    break;
}
    Toastify({
        text: msg,
        duration: 1000,
        destination: "https://github.com/apvarun/toastify-js",
        newWindow: true,
        close: true,
        gravity: "bottom", // `top` or `bottom`
        position: "left", // `left`, `center` or `right`
        stopOnFocus: true, // Prevents dismissing of toast on hover
        style: {
          background: bgcolor,
        },
    
      }).showToast();
    
}
















// ------------------------

btn345.onclick=function(){
    console.log(users)
}
