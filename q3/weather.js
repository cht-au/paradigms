function toCelsius(){
	// grabs the input from the user
	let input =  document.getElementById("temperature").value;
    let number = Number(input)


	
    if(isNaN(number)) {
        document.getElementById("result-parent").innerHTML = " <b> Please input a valid number! </b>";
        document.getElementById("result-parent").style.visibility = "visible";
		document.getElementById("result-parent").classList.add("myparagraph")
        return;
    }
	else {
		document.getElementById("result-parent").classList.remove("myparagraph")
		document.getElementById("result-parent").innerHTML = `The Temperature in Celsius is <span id="result"></span>`;
	}





	// converts the temperature to C
	let celsius = (input - 32) * 5/9;

	// show back to the user, on the <span> element
	document.getElementById("result").innerText = celsius;
	// makes the div visible
	// element.style can be used to change CSS properties of an HTML document
	document.getElementById("result-parent").style.visibility = "visible";
}