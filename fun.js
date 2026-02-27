var infoCorrecta = false;
function primero(){
    let eleccion = document.getElementById("hacerNueva");
    if(eleccion.checked){
        let cambio = document.getElementById("opcion2").style.display = "none";
        let muestra = document.getElementById("opcion1").style.display = "block";
    }
    else{
        let cambio = document.getElementById("opcion1").style.display = "none";
        let muestra = document.getElementById("opcion2").style.display = "block";
    }
}
function fechas(){
    let introducido = document.getElementById("data").value;
    let compara = new Date(introducido);
    let ahora = new Date();

    if(ahora < compara){
        document.getElementById("fechamal").style.display="block";
        infoCorrecta = false;

    }
    else{
        document.getElementById("fechamal").style.display="none";
        infoCorrecta = true;
    }
}
document.getElementById("hacerNueva").addEventListener("change", primero);
document.getElementById("renovar").addEventListener("change", primero);
document.getElementById("data").addEventListener("change", fechas);