/* The withdrawal form (pages/recesso.astro): fill, check, confirm. The
   statement on the page is the one the server records and emails. */
import { statement } from "./statement";

const form = document.querySelector<HTMLFormElement>("[data-withdraw]");
if (form) {
  const step = (name: string) => form.querySelector<HTMLElement>(`[data-step="${name}"]`)!;
  const fill = step("fill");
  const confirm = step("confirm");
  const status = form.querySelector<HTMLElement>("[data-status]")!;
  const button = form.querySelector<HTMLButtonElement>("[data-confirm]")!;
  const field = (name: string) => form.elements.namedItem(name) as HTMLInputElement;
  const values = () => ({ name: field("name").value.trim(), email: field("email").value.trim(), order: field("order").value.trim() });

  const say = (text: string, bad = false) => {
    status.textContent = text;
    status.classList.toggle("is-bad", bad);
  };

  const order = new URLSearchParams(location.search).get("ordine");
  if (order) field("order").value = `Ordine ${order}`.slice(0, 200);

  form.querySelector("[data-back]")?.addEventListener("click", () => {
    confirm.hidden = true;
    fill.hidden = false;
    say("");
    field("name").focus();
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (confirm.hidden) {
      const wrong = [...fill.querySelectorAll("input")].find((el) => !el.value.trim() || !el.checkValidity());
      if (wrong) {
        say("Controlla nome, email e cosa hai comprato.", true);
        wrong.focus();
        return;
      }
      say("");
      form.querySelector("[data-statement]")!.textContent = statement(values());
      fill.hidden = true;
      confirm.hidden = false;
      confirm.focus();
      return;
    }
    button.disabled = true;
    say("Invio in corso…");
    try {
      const res = await fetch("/api/recesso", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(values()),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; when?: string; error?: string };
      if (!res.ok || !json.ok) throw new Error(json.error ?? String(res.status));
      const done = document.querySelector<HTMLElement>("[data-done]")!;
      done.querySelector("[data-when]")!.textContent = json.when ?? "";
      form.hidden = true;
      done.hidden = false;
      done.focus();
    } catch (err) {
      say(
        String(err).includes("rate_limited")
          ? "Troppi invii in poco tempo: riprova tra qualche minuto."
          : "Non è partito. Riprova, o scrivici a info@alpacode.it: vale lo stesso.",
        true,
      );
    } finally {
      button.disabled = false;
    }
  });
}

export {};
