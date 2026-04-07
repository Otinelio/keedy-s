const WA = "https://wa.me/22870808181";

export function openWhatsApp(text: string) {
  const url = `${WA}?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

export function buildOrderMessage(
  lines: { name: string; quantity: number }[],
  firstName: string,
  time: string
): string {
  const items = lines.map((l) => `- ${l.name} x${l.quantity}`).join("\n");
  return `Bonjour Keedy's 👋 Je souhaite commander :\n${items}\nNom : ${firstName}\nHeure souhaitée : ${time}`;
}

export function buildReservationMessage(
  guests: number,
  date: string,
  time: string,
  name: string
): string {
  return `Bonjour Keedy's, je souhaite réserver une table pour ${guests} personnes le ${date} à ${time}. Nom : ${name}.`;
}
