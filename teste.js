        function checkLogin() {
            var username = document.getElementById('username').value;
            var password = document.getElementById('password').value;

            // Verifica se o nome de usuário é "Maria Eduarda Lisboa de Assis" e a senha é "19082004"//
            if (username !== "Ingrid") {
                alert("Usuário inválido. Tente novamente");

            } 
            
            else if (password !== "09052025") {
                alert("Senha incorreta. Tente novamente");
                
            } 
            
            else {
                // Se o nome de usuário e a senha estiverem corretos, redireciona para a página de login bem-sucedido
                window.location.href = "teste1.html"; // redireciona para a página de login bem-sucedido
            
            }}
