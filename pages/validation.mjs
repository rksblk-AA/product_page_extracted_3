export const limits = {name:100,company:160,phone:32,email:254,airflow:120,projectType:32,message:2000};
export const types = ['Restaurant','Hotel','Cloud Kitchen','Food Court','Industrial Kitchen','Other'];
export function validate(data) {
  for (const [field,max] of Object.entries(limits)) {
    const value = data?.[field];
    if(typeof value !== 'string' || value.length>max || /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(value) ||
      (field!=='message' && /[\n\r\t]/.test(value))) return 'Check the '+field+' field (maximum '+max+' characters).';
  }
  if (!data.name.trim()) return 'Enter your company or name.';
  if (!data.phone && !data.email) return 'Enter your phone or email.';
  if (data.phone && (!/^[+]?\d[\d() .-]*$/.test(data.phone) || !/^\d{7,15}$/.test(data.phone.replace(/\D/g,''))))
    return 'Enter a phone number with 7 to 15 digits, including the country code where applicable.';
  if (data.email && !/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(data.email)) return 'Enter a valid email address.';
  if (!types.includes(data.projectType)) return 'Choose a project type.';
  return '';
}
export function sheetCell(s) {
  return /^[\s\uFEFF]*[=+@-]/.test(s) ? "'"+s : s;
}
