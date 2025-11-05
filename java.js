function multiplica() {
        const n1 = Number(document.getElementById('nota1').value) || 0;
        const n2 = Number(document.getElementById('nota2').value) || 0;
        document.getElementById('resMulti').textContent = n1 * n2;
    }

    function diminui() {
        const n1 = Number(document.getElementById('nota3').value) || 0;
        const n2 = Number(document.getElementById('nota4').value) || 0;
        document.getElementById('resSub').textContent = n1 - n2;
    }

    function soma() {
        const n1 = Number(document.getElementById('nota5').value) || 0;
        const n2 = Number(document.getElementById('nota6').value) || 0;
        document.getElementById('resSoma').textContent = n1 + n2;
    }

    function divide() {
        const n1 = Number(document.getElementById('nota7').value) || 0;
        const n2 = Number(document.getElementById('nota8').value) || 0;
        if (n2 === 0) {
            document.getElementById('resDiv').textContent = "Erro: ÷ por 0";
        } else {
            document.getElementById('resDiv').textContent = (n1 / n2).toFixed(2);
        }
    }
document.querySelectorAll('input[type=number]').forEach(input => {
        input.addEventListener('input', () => {
            const id = input.id;
            if (id <= 'nota2') multiplica();
            else if (id <= 'nota4') diminui();
            else if (id <= 'nota6') soma();
            else divide();
        });
    });