export class ManagementView {
  private currency = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

  revenue(amount: string): string {
    return "Total recebido: " + this.currency.format(Number(amount));
  }

  courtesy(count: number): string {
    return "Tickets de cortesia: " + count;
  }

  bind(name: string, load: (period: string) => Promise<string>): void {
    const form = document.querySelector<HTMLFormElement>("#" + name + "-form")!;
    const input = document.querySelector<HTMLInputElement>("#" + name + "-period")!;
    const result = document.querySelector<HTMLElement>("#" + name + "-result")!;
    let latestRequest = 0;

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const request = ++latestRequest;
      const period = input.value;
      const label = period.split("-").reverse().join("/");
      result.textContent = "Consultando…";
      try {
        const summary = await load(period);
        if (request === latestRequest) result.textContent = label + " · " + summary;
      } catch {
        if (request === latestRequest) result.textContent = "Não foi possível consultar o período " + label + ".";
      }
    });
  }
}
