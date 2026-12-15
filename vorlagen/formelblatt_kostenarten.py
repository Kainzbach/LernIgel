"""Formelblatt Kostenarten erzeugen (Y-Theme und Y-Theme (Weiß)).

Aufruf aus dem Repo-Ordner:  python3 vorlagen/formelblatt_kostenarten.py
Ergebnis in assets/:  formelblatt-kostenarten-y.pdf / -weiss.pdf  und die Vorschaubilder *.webp

Braucht: Python mit playwright (Chromium), qrcode, Pillow sowie pdftoppm (poppler).
Schrift: Rajdhani aus assets/fonts, Fließtext Inter (muss auf dem Rechner installiert sein).
Inhalt und Aufbau stehen in vorlagen/formelblatt-kostenarten.html; die Farben der beiden Fassungen hier.
"""
import base64, os, subprocess, sys
import qrcode
from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VORLAGE = os.path.join(ROOT, 'vorlagen', 'formelblatt-kostenarten.html')
THEMES = {
    'y': dict(bg='radial-gradient(ellipse at 80% 0%,#0d3a12 0,#061509 55%,#040e06 100%)', acc='#c9f53a', ink='#f2ffd0', muted='#9fb894',
              axis='#6f8a62', line='#1f5a1c', accink='#0b1a07', text='#d6ffb0', text2='#b9d6a4', tile='rgba(9,40,14,.85)',
              field='rgba(255,255,255,.05)', hatch='rgba(255,255,255,.04)', qr='#06180c'),
    'weiss': dict(bg='radial-gradient(ellipse at 80% 0%,#dff0d4 0,#f1f9ec 55%,#ffffff 100%)', acc='#2a7a14', ink='#0c2a14', muted='#4a6b50',
                  axis='#6a8a66', line='#c5dfb8', accink='#ffffff', text='#0c2a14', text2='#2f4a33', tile='rgba(255,255,255,.94)',
                  field='rgba(12,42,20,.05)', hatch='rgba(12,42,20,.06)', qr='#0c2a14'),
}


def qr_svg(color):
    q = qrcode.QRCode(border=0, box_size=1)
    q.add_data('https://lernigel.de')
    q.make()
    m = q.get_matrix()
    n = len(m)
    d = ''.join(f'M{x} {y}h1v1h-1z' for y, r in enumerate(m) for x, v in enumerate(r) if v)
    return f'<svg viewBox="0 0 {n} {n}" width="68" height="68" shape-rendering="crispEdges"><path d="{d}" fill="{color}"/></svg>'


def main():
    tpl = open(VORLAGE, encoding='utf-8').read()
    leo = 'data:image/png;base64,' + base64.b64encode(open(os.path.join(ROOT, 'vorlagen', 'leo.png'), 'rb').read()).decode()
    fonts = 'file://' + os.path.join(ROOT, 'assets', 'fonts')
    with sync_playwright() as p:
        b = p.chromium.launch()
        for key, t in THEMES.items():
            theme = ';'.join(f'--{k}:{v}' for k, v in t.items() if k != 'qr')
            html = tpl.replace('{{THEME}}', theme).replace('{{LEO}}', leo).replace('{{QR}}', qr_svg(t['qr'])).replace('{{FONTS}}', fonts)
            tmp = os.path.join(ROOT, 'vorlagen', f'.tmp-{key}.html')
            open(tmp, 'w', encoding='utf-8').write(html)
            pg = b.new_page()
            pg.goto('file://' + tmp)
            pg.wait_for_timeout(500)
            pdf = os.path.join(ROOT, 'assets', f'formelblatt-kostenarten-{key}.pdf')
            pg.pdf(path=pdf, width='793.7px', height='1122.5px', print_background=True, page_ranges='1')
            pg.close()
            os.remove(tmp)
            png = os.path.join(ROOT, 'vorlagen', f'.tmp-{key}')
            subprocess.run(['pdftoppm', '-r', '110', '-png', '-singlefile', pdf, png], check=True)
            Image.open(png + '.png').convert('RGB').save(pdf.replace('.pdf', '.webp'), 'WEBP', quality=82)
            os.remove(png + '.png')
            print('erzeugt:', os.path.relpath(pdf, ROOT))
        b.close()


if __name__ == '__main__':
    sys.exit(main())
