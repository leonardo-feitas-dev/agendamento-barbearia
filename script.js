// Script que gerencia o formulário de agendamento
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("booking-form");
  const confirmationDiv = document.getElementById("confirmation");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    // Pegando os valores do formulário
    const name = document.getElementById("name").value.trim();
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;

    // Verificar se todos os campos estão preenchidos
    if (!name || !date || !time) {
      alert("Por favor, preencha todos os campos antes de confirmar.");
      return;
    }

    // Exibir mensagem de confirmação
    confirmationDiv.innerHTML = `<strong>Obrigado, ${name}!</strong> Seu horário foi agendado para <strong>${date}</strong> às <strong>${time}</strong>.`;
    confirmationDiv.classList.remove("hidden");

    // Limpar o formulário
    form.reset();
  });
});