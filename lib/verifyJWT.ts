export async function verifyJWT(token: string, secret: string) {
    const [, payloadB64, signatureB64] = token.split(".");
  
    const encoder = new TextEncoder();
    const key = await crypto.subtle.importKey(
      "raw",
      encoder.encode(secret),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["verify"]
    );
  
    const valid = await crypto.subtle.verify(
      "HMAC",
      key,
      Uint8Array.from(atob(signatureB64), c => c.charCodeAt(0)),
      encoder.encode(`${token.split(".")[0]}.${payloadB64}`)
    );
  
    if (!valid) throw new Error("Invalid signature");
  
    return JSON.parse(atob(payloadB64));
  }
  