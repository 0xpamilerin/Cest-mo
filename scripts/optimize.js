const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const dir = path.join(__dirname, '../assets/images');

fs.readdir(dir, (err, files) => {
  if (err) throw err;
  
  files.forEach(file => {
    if (file.match(/\.(png|jpg|jpeg)$/i)) {
      const ext = path.extname(file);
      const base = path.basename(file, ext);
      const outPath = path.join(dir, `${base}.webp`);
      
      sharp(path.join(dir, file))
        .webp({ quality: 80 })
        .toFile(outPath)
        .then(() => {
          console.log(`Optimized: ${file} -> ${base}.webp`);
          // Optionally delete the old file to clean up, but we'll leave it for safety
          // fs.unlinkSync(path.join(dir, file));
        })
        .catch(err => {
          console.error(`Error processing ${file}:`, err);
        });
    }
  });
});
