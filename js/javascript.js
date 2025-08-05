function btnContacto() {
    const inputElementNombre = document.getElementById("txtNombre");
    const vNombre = inputElementNombre.value;
    const inputElementEmail = document.getElementById("txtEmail");
    const vEmail = inputElementEmail.value;
    const inputElementExperiencia = document.getElementById("txtExperiencia");
    const vExperiencia = inputElementExperiencia.value;
    if (vNombre.trim() !== "" && vEmail.trim() !== "" && vExperiencia.trim() !== "") {
        alert("Hola "+ vNombre +", gracias por comunicarte a BIEN CARGADO Tomamos mucho en cuenta tus comentarios para nuestra mejora continua, Saludos.");
    } else {
        
    }
    
}