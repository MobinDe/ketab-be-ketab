import fs from 'fs';
import path from 'path';
import https from 'https';

const dir = path.join(process.cwd(), 'public', 'images', 'books');
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

// کدهای ISBN (شناسه بین‌المللی) ۴۰ کتاب شما
const isbns = [
  '9780241978658', '9780060883287', '9780062315007', '9781501158029', '9780156012195',
  '9780451526342', '9789643510291', '9780934211181', '9780374530716', '9780143058144',
  '9780451524935', '9780934211310', '9780553213690', '9780156007757', '9781400079988',
  '9780735211292', '9781593156392', '9780807014295', '9780590353427', '9780618640157',
  '9780934211082', '9780934211259', '9780934211211', '9780934211075', '9789641752663',
  '9780934211280', '9780934211273', '9780670034857', '9780441172719', '9780553293357',
  '9780374533557', '9781577314806', '9781878424310', '9781590302266', '9780140441185',
  '9780140455113', '9789643510239', '9780691101347', '9780684801223', '9780374528379'
];

function downloadImage(url, dest) {
  return new Promise((resolve, reject) => {
    const options = {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' },
      rejectUnauthorized: false
    };
    
    https.get(url, options, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return downloadImage(res.headers.location, dest).then(resolve).catch(reject);
      }
      if (res.statusCode !== 200) {
        return reject(new Error(`Status: ${res.statusCode}`));
      }
      const file = fs.createWriteStream(dest);
      res.pipe(file);
      file.on('finish', () => { file.close(resolve); });
    }).on('error', (err) => {
      fs.unlink(dest, () => {});
      reject(err);
    });
  });
}

async function startDownload() {
  console.log('⏳ شروع دانلود عکس‌های واقعی از دیتابیس Open Library...');
  
  for (let i = 0; i < 40; i++) {
    const id = i + 1;
    const filepath = path.join(dir, `${id}.jpg`);
    const isbn = isbns[i];
    
    // دریافت عکس از Open Library از طریق پروکسی
    const proxyUrl = `https://images.weserv.nl/?url=covers.openlibrary.org/b/isbn/${isbn}-L.jpg&w=400&h=600&fit=cover`;

    console.log(`⬇️ در حال دانلود عکس ${id}...`);
    
    try {
      await downloadImage(proxyUrl, filepath);
      
      // چک کردن حجم عکس: اگر خیلی کم بود (زیر 5 کیلوبایت)، یعنی Open Library عکسی نداشته
      const stats = fs.statSync(filepath);
      if (stats.size < 5000) {
        throw new Error('Blank image');
      }
      console.log(`✅ عکس واقعی ${id}.jpg با موفقیت ذخیره شد.`);
      
    } catch (error) {
      // اگر عکس پیدا نشد، یک جلد کتاب واقعی و باکیفیت جایگزین می‌کنیم
      console.log(`⚠️ جلد اصلی برای ${id} پیدا نشد، استفاده از جلد جایگزین...`);
      try {
        await downloadImage(`https://images.weserv.nl/?url=images.unsplash.com/photo-1544947950-fa07a98d237f&w=400&h=600&fit=cover`, filepath);
        console.log(`✅ جلد جایگزین واقعی برای ${id} ذخیره شد.`);
      } catch (e) {
        console.log(`❌ خطا در دانلود ${id}`);
      }
    }
  }
  console.log('🎉 تمام شد! حالا سایت را رفرش کنید (Ctrl+F5).');
}

startDownload();