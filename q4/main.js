function show_email(){
    const emailDiv = document.getElementById('email-display');
    if (emailDiv) {
        emailDiv.textContent = 'cta@nd.edu';
        emailDiv.style.display = 'block';
    }
}