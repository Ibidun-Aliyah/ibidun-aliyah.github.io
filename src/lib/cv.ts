// Your CV lives at public/cv/Aliyah-Ibidun-CV.pdf. Upload or replace it from your posting page ("My CV").
// Buttons for it only appear on the site when the file exists.
import fs from 'node:fs';
export const CV_FILE = 'Aliyah-Ibidun-CV.pdf';
export const CV_PATH = `/cv/${CV_FILE}`;
export const hasCV = fs.existsSync(`public${CV_PATH}`);

// Your polaroid photo on the About page desktop. Upload it from your posting page.
export const PHOTO_PATH = '/images/me.jpg';
export const hasPhoto = fs.existsSync(`public${PHOTO_PATH}`);
