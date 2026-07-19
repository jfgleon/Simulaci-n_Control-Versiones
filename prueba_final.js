function validarPassword(pass) {
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{12,}$/;
    return regex.test(pass);
}

console.log("--- RESULTADOS DE VALIDACIÓN ---");
console.log("Prueba 1 (Correcta):", validarPassword("Seguridad2026!")); 
console.log("Prueba 2 (Corta):", validarPassword("Corta1!"));
console.log("Prueba 3 (Sin números):", validarPassword("SinNumeros!"));