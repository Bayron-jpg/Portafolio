export async function copiarTextoAlPortapapeles(texto) {
  if (
    typeof navigator === 'undefined' ||
    typeof navigator.clipboard?.writeText !== 'function'
  ) {
    throw new Error('Clipboard API is unavailable')
  }

  await navigator.clipboard.writeText(texto)
}
