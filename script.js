function submitform(event){

	var user=document.getElementById("user").value;
	var password=document.getElementById("password").value;
	
	if (user==="" || password===""){
	alert('Invalid information. Please try again!');
	return false;
	} 

	if (user==="Dwight" || password==="nice"){
	alert('Successful login!');
	return false;
	} else {
	alert('Invalid information. Please try again!');
	return flase;
	}


}