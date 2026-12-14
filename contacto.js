const WHATSAPP_NUMERO = "525571686449";

if (/^52\d{10}$/.test(WHATSAPP_NUMERO)) {
  const enlace = document.querySelector("#whatsapp");
  const mensaje = encodeURIComponent("Hola, Jorge. Me interesa una tienda en Shopify para mi negocio.");
  enlace.href = `https://wa.me/${WHATSAPP_NUMERO}?text=${mensaje}`;
  enlace.hidden = false;
}
