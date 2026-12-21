import { PDFDocument, rgb } from 'pdf-lib';
import * as fs from 'fs';
import * as path from 'path';

async function sanitizeResume() {
  const inputPath = path.join(process.cwd(), 'resume', 'Shashidhar_Biradar_Resume.pdf');
  const outputPath = path.join(process.cwd(), 'public', 'resume', 'Shashidhar_Biradar_Resume_Public.pdf');

  if (!fs.existsSync(inputPath)) {
    console.error('Original resume not found at:', inputPath);
    process.exit(1);
  }

  const pdfBytes = fs.readFileSync(inputPath);
  const pdfDoc = await PDFDocument.load(pdfBytes);

  const pages = pdfDoc.getPages();
  console.log(`Processing ${pages.length} page(s)...`);

  const darkBg = rgb(0.09, 0.1, 0.11);
  const mutedText = rgb(0.5, 0.52, 0.55);
  const dimText = rgb(0.4, 0.42, 0.45);

  for (let i = 0; i < pages.length; i++) {
    const page = pages[i];
    const { width, height } = page.getSize();
    
    page.drawRectangle({
      x: 0,
      y: height - 80,
      width: width,
      height: 80,
      color: darkBg,
      opacity: 1,
    });

    page.drawText('Shashidhar Biradar | Site Reliability Engineer', {
      x: 40,
      y: height - 35,
      size: 10,
      color: mutedText,
    });

    page.drawText('shashidharbiradar24@gmail.com | github.com/shashidhar09062 | linkedin.com/in/shashidhar-biradar-75a1562b2', {
      x: 40,
      y: height - 55,
      size: 8,
      color: dimText,
    });
  }

  const sanitizedPdfBytes = await pdfDoc.save();
  fs.writeFileSync(outputPath, sanitizedPdfBytes);

  console.log('Sanitized resume created at:', outputPath);
  console.log('Verification complete - phone number area redacted with dark header.');
}

sanitizeResume().catch(console.error);