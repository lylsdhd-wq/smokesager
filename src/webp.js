// WebKit 断网时可能连 blob: 都不能读。只在断网或本地 URL 失效时把原始字节交给 data:。
export function webpURL(data) {
  const bytes = new Uint8Array(data), prefix = "data:image/webp;base64,";
  if (bytes.toBase64) return prefix + bytes.toBase64();
  let raw = "";
  for (let i = 0; i < bytes.length; i += 8192) raw += String.fromCharCode(...bytes.subarray(i, i + 8192));
  return prefix + btoa(raw);
}

export async function webp(data, bitmap = false) {
  const options = { premultiplyAlpha: "none", colorSpaceConversion: "none" };
  const image = async (src) => {
    const im = new Image();
    im.src = src; await im.decode();
    return im;
  };
  if (globalThis.navigator?.onLine !== false) {
    const b = new Blob([data], { type: "image/webp" });
    if (bitmap) {
      try { return await createImageBitmap(b, options); } catch {}
    }
    let u;
    try { u = URL.createObjectURL(b); return await image(u); }
    catch {} finally { if (u) URL.revokeObjectURL(u); }
  }
  const im = await image(webpURL(data));
  if (bitmap) {
    try { return await createImageBitmap(im, options); } catch {}
  }
  return im;
}
