# Usage: python3 tools/svgsheet.py id1,id2 out.png  -> screenshots every diagram (svg/table) on each topic page into one contact sheet
import asyncio, sys, io
from playwright.async_api import async_playwright
from PIL import Image, ImageDraw
async def main(ids, out):
    shots = []
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        pg = await b.new_page(viewport={'width': 1100, 'height': 900})
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        for t in ids:
            await pg.goto(f'http://localhost:8765/index.html#/t/{t}'); await pg.wait_for_timeout(700)
            await pg.click('#allSteps'); await pg.wait_for_timeout(200)
            els = pg.locator('.story svg, .art-inline svg, .art-inline table, .q-art svg')
            for i in range(await els.count()):
                e = els.nth(i)
                if not await e.is_visible(): continue
                png = await e.screenshot()
                shots.append((f'{t}#{i}', Image.open(io.BytesIO(png)).convert('RGB')))
        print('errors', errs); await b.close()
    W = 1500; x = y = rowh = 0; placed = []
    for lab, im in shots:
        im.thumbnail((360, 300))
        if x + im.width > W: x = 0; y += rowh + 22; rowh = 0
        placed.append((lab, im, x, y)); x += im.width + 12; rowh = max(rowh, im.height)
    sheet = Image.new('RGB', (W, y + rowh + 24), 'white'); d = ImageDraw.Draw(sheet)
    for lab, im, x, y in placed: sheet.paste(im, (x, y + 18)); d.text((x, y + 2), lab, fill='red')
    sheet.save(out); print(len(shots), 'diagrams', sheet.size)
asyncio.run(main(sys.argv[1].split(','), sys.argv[2]))
