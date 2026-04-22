export function buildBtcBindMessage(address: string, nonce: string) {
  return `Bind wallet\naddress: ${address}\nnonce: ${nonce}`
}
