const form = document.querySelector("#guide-pricing");
const result = document.querySelector("#guide-price-result");

if (form && result) {
  const format = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
  form.hidden = false;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const hours = Number(data.get("hours"));
    const rate = Number(data.get("rate"));
    const costs = Number(data.get("costs"));
    const margin = Number(data.get("margin"));
    const floor = (hours * rate + costs) / (1 - margin / 100);
    const rounded = Math.ceil(Number(floor.toFixed(8)) * 100) / 100;
    result.textContent = "Estimated price floor: " + format.format(rounded);
  });
  form.addEventListener("input", () => {
    result.textContent = "";
  });
}
