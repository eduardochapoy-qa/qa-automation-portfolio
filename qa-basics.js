// 1. Arreglo (Lista de usuarios a probar)
const usersToTest = ["standard_user", "locked_out_user", "problem_user"];

// 2. Función con ciclo para validar cada usuario de la lista
function runLoginBatch(users) {
  console.log("=== STARTING LOGIN BATCH TEST ===");

  for (const user of users) {
    if (user === "locked_out_user") {
      console.log("[FAIL] User '" + user + "' is locked out of the system.");
    } else {
      console.log("[PASS] User '" + user + "' logged in successfully.");
    }
  }
}

// 3. Ejecutamos el lote de pruebas
runLoginBatch(usersToTest);
