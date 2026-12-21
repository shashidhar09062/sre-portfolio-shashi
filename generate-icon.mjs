import { createCanvas } from 'canvas';
const canvas = createCanvas(180, 180);
const ctx = canvas.getContext('2d');

// Background
ctx.fillStyle = '#030712';
ctx.beginPath();
ctx.roundRect(0, 0, 180, 180, 40);
ctx.fill();

// Outer circle
ctx.strokeStyle = '#06b6d4';
ctx.lineWidth = 8;
ctx.beginPath();
ctx.arc(90, 90, 70, 0, Math.PI * 2);
ctx.stroke();

// Cross lines
ctx.strokeStyle = '#06b6d4';
ctx.lineWidth = 6;
ctx.lineCap = 'round';
ctx.beginPath();
ctx.moveTo(90, 40);
ctx.lineTo(90, 140);
ctx.stroke();

ctx.beginPath();
ctx.moveTo(40, 90);
ctx.lineTo(140, 90);
ctx.stroke();

// Center dot
ctx.fillStyle = '#06b6d4';
ctx.beginPath();
ctx.arc(90, 90, 10, 0, Math.PI * 2);
ctx.fill();

const fs = await import('fs');
fs.writeFileSync('public/apple-touch-icon.png', canvas.toBuffer('image/png'));
console.log('Created apple-touch-icon.png');
