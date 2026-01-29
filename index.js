const plans = document.querySelectorAll(".plan");

plans.forEach(plan => {
  const radio = plan.querySelector("input");

  radio.addEventListener("change", () => {
    plans.forEach(p => p.classList.remove("active"));
    plan.classList.add("active");
  });

  // default active
  if (radio.checked) {
    plan.classList.add("active");
  }
});
