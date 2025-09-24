function validarFormulario() {
 const name = document.getElementById("name").value.trim();
 const nickname = document.getElementById("nickname").value.trim();
 const day = parseInt(document.getElementById("day").value);
 const month = parseInt(document.getElementById("month").value);
 const year = parseInt(document.getElementById("year").value);
 const cpf = document.getElementById("cpf").value.trim();
 const team = document.getElementById("team_id").value;
 const sports = document.querySelectorAll("input[name='sport']:checked");

 const atual = new Date().getFullYear();

 if (name.length < 10 || name.length > 80) return false;
 if (nickname.length < 2 || nickname.length > 20) return false;
 if (isNaN(day) || day < 1 || day > 31) return false;
 if (isNaN(month) || month < 1 || month > 12) return false;
 if (isNaN(year) || year < 1900 || year > atual) return false;

 const cpfRegex = /^\d{3}\.\d{3}\.\d{3}-\d{2}$/;
 if (!cpfRegex.test(cpf)) return false;

 if (!team) return false;
 if (sports.length === 0) return false;

 return true;
}

function gerarJSON() {
 if (!validarFormulario()) {
 alert("Erro: Existem campos inválidos no formulário.");
 return null;
 }

 const name = document.getElementById("name").value.trim();
 const nickname = document.getElementById("nickname").value.trim();
 const day = document.getElementById("day").value.padStart(2, "0");
 const month = document.getElementById("month").value.padStart(2, "0");
 const year = document.getElementById("year").value;
 const cpf = document.getElementById("cpf").value.trim();
 const team = document.getElementById("team_id").value;

 const sports = Array.from(document.querySelectorAll("input[name='sport']:checked"))
 .map(sport => parseInt(sport.id));

 const dados = {
 name: name,
 nickname: nickname,
 birth_date: `${year}-${month}-${day}`,
 cpf: cpf,
 team_id: team,
 sports: sports
 };

 document.getElementById("resultado").innerHTML =
 syntaxHighlight(JSON.stringify(dados, null, 2));

 return dados;
}

// Função auxiliar para colorir JSON
function syntaxHighlight(json) {
 if (typeof json != "string") {
 json = JSON.stringify(json, undefined, 2);
 }
 json = json.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
 return json.replace(
 /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(?:\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g,
 function (match) {
 let cls = "json-number";
 if (/^"/.test(match)) {
 if (/:$/.test(match)) {
 cls = "json-key";
 } else {
 cls = "json-string";
 }
 } else if (/true|false/.test(match)) {
 cls = "json-boolean";
 } else if (/null/.test(match)) {
 cls = "json-null";
 }
 return '<span class="' + cls + '">' + match + "</span>";
 }
 );
}