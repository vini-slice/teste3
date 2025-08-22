let currentStep = 1;

function nextStep(step) {
    // Validações básicas
    if (step === 1) {
        const cpf = document.getElementById('cpf').value;
        if (cpf.length !== 14) return alert('CPF inválido');
    } else if (step === 2) {
        const phone = document.getElementById('celular').value;
        if (phone.length < 19) return alert('Celular inválido');
    } else if (step === 3) {
        const codes = document.querySelectorAll('.code-inputs input');
        let code = '';
        codes.forEach(input => code += input.value);
        if (code.length !== 6) return alert('Código incompleto');
    } else if (step === 4) {
        const senha = document.getElementById('senha').value;
        const confirma = document.getElementById('confirma-senha').value;
        if (senha !== confirma || senha.length < 8) return alert('Senhas não coincidem ou muito curta');
    }

    document.getElementById(`step${step}`).classList.remove('active');
    currentStep++;
    document.getElementById(`step${currentStep}`).classList.add('active');
}

function goBack() {
    if (currentStep > 1) {
        document.getElementById(`step${currentStep}`).classList.remove('active');
        currentStep--;
        document.getElementById(`step${currentStep}`).classList.add('active');
    }
}

function finish() {
    if (!document.getElementById('terms').checked) return alert('Aceite os termos');
    alert('Cadastro concluído!'); // Simula fim, redirecione para dashboard real
}

// Máscaras
function maskCPF(input) {
    let value = input.value.replace(/\D/g, '');
    if (value.length > 11) value = value.slice(0, 11);
    value = value.replace(/(\d{3})(\d)/, '$1.$2')
                 .replace(/(\d{3})(\d)/, '$1.$2')
                 .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    input.value = value;
}

function maskPhone(input) {
    let value = input.value.replace(/\D/g, '');
    if (value.length > 13) value = value.slice(0, 13); // +55 (11) 99999-9999 = 13 dígitos
    value = value.replace(/^(\d{2})(\d)/g, '+$1 ($2')
                 .replace(/(\d{2})(\d)/, '$1) $2')
                 .replace(/(\d{5})(\d{4})$/, '$1-$2');
    input.value = value;
}

function maskCode(input, index) {
    input.value = input.value.replace(/\D/g, '');
    if (input.value.length === 1 && index < 5) {
        document.querySelectorAll('.code-inputs input')[index + 1].focus();
    }
}