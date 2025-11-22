const usuario = "root"
const contrasena = "12345"

function iniciarsesion(){
    let intentos = 0 
        while(intentos < 3){
            let usuarioReal = prompt("Ingrese el usuario");
            let contrasenaReal = prompt("Ingrese la contraseña");
            
            if(usuarioReal === usuario && contrasenaReal === contrasena){
            console.log("Bienvenido")
            }else{
            console.log("Usuario o Contraseña incorrectos \n Berifique que el usuario esté registrado")
            intentos ++
        }
    }
}
 iniciarsesion();







