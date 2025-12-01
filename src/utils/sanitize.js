import xss from "xss";

export function sanitizeString(str) {
  if (!str) return str;
  return xss(str.trim());
}

export function sanitizeMac(mac) {
  if (!mac) return mac;
  const cleaned = sanitizeString(mac).replace(/\s+/g, "");
  return cleaned.toUpperCase();
}
 
