document.getElementById("form").addEventListener("submit",async (e)=>{
    e.preventDefault();
    var userobj={
        firstName:e.target.firstname.value,
        lastName:e.target.lastname.value,
        emailId:e.target.emailid.value,
        password:e.target.password.value,
        phoneNumber:e.target.phonenumber.value
    }
    try{
        const response = await fetch('./signup', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userobj)
    });
        const result = await response.json();
        console.log('User created:', result);
        alert('User created successfully!');
    }catch(err){
        console.log("error happened");
    }
})