# -*- coding: utf-8 -*-
# ┘è╪╡╪║┘ّ╪▒ ╪د┘╪╡┘ê╪▒ ╪د┘┘â╪ذ┘è╪▒╪ر ┘ê┘è╪ص┘ê┘┘ç╪د ╪ح┘┘ë WebP ┘╪ز╪«┘┘è┘ ┘ê╪▓┘ ╪د┘╪ز╪ص┘à┘è┘ ╪د┘╪ث┘ê┘.
# ╪┤╪║┘ّ┘┘ç ╪ذ┘:  python scripts/optimize-images.py
import os
import sys
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# (╪د┘┘à╪│╪د╪▒╪î ╪ث┘é╪╡┘ë ╪╣╪▒╪╢╪î ╪د┘╪ش┘ê╪»╪ر)
JOBS = [
    ('assets/services/passport-abroad.webp', 800, 78),
    ('assets/services/passport-fast.webp', 800, 78),
    ('assets/services/cctv-cameras.webp', 800, 78),
    ('assets/services/whatsapp-consult.webp', 800, 78),
    ('assets/ai-avatar.png', 640, 80),
]


def human(n):
    return '%.0f KB' % (n / 1024)


def main():
    total_before = 0
    total_after = 0
    print('%-46s %10s %10s' % ('file', 'before', 'after'))
    print('-' * 70)
    for rel, max_w, quality in JOBS:
        path = os.path.join(ROOT, rel)
        if not os.path.exists(path):
            print('%-46s %10s' % (rel, 'MISSING'))
            continue
        before = os.path.getsize(path)
        with Image.open(path) as im:
            im = im.convert('RGB')
            if im.width > max_w:
                h = round(im.height * max_w / im.width)
                im = im.resize((max_w, h), Image.LANCZOS)
            if rel.lower().endswith('.png'):
                out = path
                im.save(out, 'PNG', optimize=True)
            else:
                out = os.path.splitext(path)[0] + '.webp'
                im.save(out, 'WEBP', quality=quality, method=6)
        after = os.path.getsize(out)
        total_before += before
        total_after += after
        print('%-46s %10s %10s  (%dx%d)' % (
            os.path.basename(out), human(before), human(after), im.width, im.height))
    print('-' * 70)
    print('%-46s %10s %10s   saved %s' % (
        'TOTAL', human(total_before), human(total_after),
        human(total_before - total_after)))


if __name__ == '__main__':
    sys.exit(main())
