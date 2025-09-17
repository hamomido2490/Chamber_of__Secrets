import CryptoJS from 'crypto-js';

const SECRET_KEY = 'chamber-secrets-key-2025'; // يمكن تغييره لأمان أفضل

// دالة لتشفير البيانات وحفظها في localStorage
export const setSecureItem = (key, value) => {
  try {
    const encrypted = CryptoJS.AES.encrypt(JSON.stringify(value), SECRET_KEY).toString();
    localStorage.setItem(key, encrypted);
  } catch (error) {
    console.error('خطأ في حفظ البيانات المشفرة:', error);
  }
};

// دالة لقراءة وفك تشفير البيانات من localStorage
export const getSecureItem = (key) => {
  try {
    const encrypted = localStorage.getItem(key);
    if (!encrypted) return null;
    
    const bytes = CryptoJS.AES.decrypt(encrypted, SECRET_KEY);
    const decrypted = bytes.toString(CryptoJS.enc.Utf8);
    return JSON.parse(decrypted);
  } catch (error) {
    console.error('خطأ في قراءة البيانات المشفرة:', error);
    return null;
  }
};

// دالة لإزالة عنصر
export const removeSecureItem = (key) => {
  localStorage.removeItem(key);
};
