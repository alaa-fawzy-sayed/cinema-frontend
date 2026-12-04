// Small form checks. Each returns true when the value is valid.
export const isEmail = (v) => /\S+@\S+\.\S+/.test(v);
export const isStrongPassword = (v) => v.length >= 8 && /\d/.test(v);
export const isCardNumber = (v) => /^\d{16}$/.test(v.replace(/\s/g, ""));
export const isCvv = (v) => /^\d{3,4}$/.test(v);
export const isFutureExpiry = (v) => {
  const m = /^(0[1-9]|1[0-2])\/(\d{2})$/.exec(v);
  if (!m) return false;
  const now = new Date();
  const year = 2000 + Number(m[2]);
  return year > now.getFullYear() || (year === now.getFullYear() && Number(m[1]) >= now.getMonth() + 1);
};
