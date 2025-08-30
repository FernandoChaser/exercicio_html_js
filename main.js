
const form = document.getElementById('formAB');
const aEl = document.getElementById('campoA');
const bEl = document.getElementById('campoB');
const msg = document.getElementById('mensagem');

form.addEventListener('submit', function (e) {
    e.preventDefault(); // evita recarregar a página

    const A = parseFloat(aEl.value);
    const B = parseFloat(bEl.value);

    // valida se os campos estão preenchidos com números
    if (Number.isNaN(A) || Number.isNaN(B)) {
        msg.textContent = 'Preencha os dois campos numéricos.';
        msg.className = 'erro';
        return;
    }

    if (B > A) {
        msg.textContent = '✅ Válido: o número B é maior que o número A.';
        msg.className = 'ok';
        // se quiser enviar de verdade, remova o preventDefault ou faça um fetch aqui
    } else {
        msg.textContent = '❌ Inválido: o número B deve ser MAIOR que o número A.';
        msg.className = 'erro';
    }
});