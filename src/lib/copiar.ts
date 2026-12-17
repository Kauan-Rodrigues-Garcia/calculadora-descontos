/**
 * Copia texto para a área de transferência.
 *
 * `navigator.clipboard` só existe em página segura (https ou localhost). No
 * Coolify a calculadora abre por http, e lá ele não existe: cai no jeito
 * antigo, um textarea escondido + `document.execCommand("copy")`, que funciona
 * em http porque roda dentro do clique.
 */
export async function copiarTexto(texto: string): Promise<void> {
  if (window.isSecureContext && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(texto);
      return;
    } catch {
      // segue para o jeito antigo
    }
  }

  const area = document.createElement("textarea");
  area.value = texto;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.top = "0";
  area.style.left = "0";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.focus();
  area.select();
  area.setSelectionRange(0, texto.length);
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } finally {
    document.body.removeChild(area);
  }
  if (!ok) throw new Error("Não foi possível copiar");
}
