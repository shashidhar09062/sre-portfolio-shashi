"""Stitch overlapping section screenshots produced by capture-redesign.mjs."""
import glob
import json
import os
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
report_paths = sorted(glob.glob(os.path.join(ROOT, 'screenshots', 'verification-*.json')))

for report_path in report_paths:
    with open(report_path) as f:
        report = json.load(f)

    for capture in report.get('captures', []):
        slices = [item for item in capture['slices'] if os.path.exists(item['path'])]
        if not slices:
            print(f"skipped {capture['output']} (already stitched)")
            continue

        images = [Image.open(item['path']) for item in slices]
        width = images[0].width
        total_height = max(1, int(round(capture['height'])))
        stitched = Image.new('RGB', (width, total_height), (5, 7, 10))
        scale = width / capture['width']

        for item, image in zip(slices, images):
            if scale != 1:
                image = image.resize((width, int(image.height / scale)))
            offset = round(item['scrollY'] - capture['top'])
            crop_top = max(0, -offset)
            paste_y = max(0, offset)
            available = min(image.height - crop_top, total_height - paste_y)
            if available <= 0:
                continue
            piece = image.crop((0, crop_top, width, crop_top + available))
            stitched.paste(piece, (0, paste_y))

        if width > 900:
            scale_out = 900 / width
            stitched = stitched.resize((900, int(stitched.height * scale_out)))

        stitched.save(capture['output'], optimize=True)
        for item in slices:
            os.remove(item['path'])
        print(f"stitched {capture['output']}")

    report['captures'] = []
    with open(report_path, 'w') as f:
        json.dump(report, f, indent=2)
