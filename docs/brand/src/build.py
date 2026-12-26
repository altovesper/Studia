"""Rebuild every Studia logo file. Run: python docs/brand/src/build.py (needs fonttools, brotli, pillow, Chrome)."""
from pathlib import Path

from draw import outline, png, svg
from page import page

HERE = Path(__file__).resolve().parent
BRAND, ROOT = HERE.parent, HERE.parents[2]
PUBLIC = ROOT / "public"
FONT = ROOT / "node_modules/@fontsource-variable/atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-wght-normal.woff2"

INK, MARKER, WHITE = "#17223B", "#FFE04A", "#FFFFFF"

# One pass of a chisel tip on a 96 unit grid: slanted ends, a slight climb, a corner left by lifting the pen.
SWIPE = "M13 21.5L88 13.5Q92 13 91.4 17L83.5 76.5Q83 80.5 79 81L8 87.5Q4 88 4.6 84L11 25Q11.3 21.7 13 21.5Z"


def letter(size=88):
    d, w = outline(FONT, {"wght": 800}, "S", size)
    return d, w


def mark(ink=INK, marker=MARKER):
    d, w = letter()
    return f'<path d="{SWIPE}" fill="{marker}"/><path transform="translate({48 - w / 2:.2f} 80.5)" d="{d}" fill="{ink}"/>'


def mono(ink=INK):
    """One colour: the swipe is solid and the letter is cut out of it."""
    d, w = letter()
    return (f'<mask id="s"><path fill="#fff" d="M0 0h96v96H0z"/><path transform="translate({48 - w / 2:.2f} 80.5)" d="{d}" fill="#000"/></mask>'
            f'<path d="{SWIPE}" fill="{ink}" mask="url(#s)"/>')


def lockup(text):
    """The same S starts the word, so the name is read once: S on the swipe, then tudia."""
    d, width = outline(FONT, {"wght": 800}, "tudia", 88, -0.012)
    return svg(97 + width + 3, 96, f'{mark()}<path transform="translate(94 80.5)" d="{d}" fill="{text}"/>', "Studia")


def write(name, text, folder=BRAND):
    (folder / name).write_text(text, encoding="utf8", newline="\n")


def main():
    write("mark.svg", svg(96, 96, mark(), "Studia"))
    write("mark-mono.svg", svg(96, 96, mono(), "Studia"))
    write("lockup.svg", lockup(INK))
    write("lockup-dark.svg", lockup(WHITE))
    write("studia.svg", lockup(INK), PUBLIC)
    write("studia-dark.svg", lockup(WHITE), PUBLIC)
    d, w = letter(100)
    write("icon.svg", svg(96, 96, f'<path fill="{MARKER}" d="M0 0h96v96H0z"/><path transform="translate({48 - letter(78)[1] / 2:.2f} 76)" d="{letter(78)[0]}" fill="{INK}"/>', "Studia"))
    # at 16 px the slanted swipe turns to mush, so the favicon is a plain block with a larger letter
    write("favicon.svg", svg(96, 96, f'<rect width="96" height="96" rx="14" fill="{MARKER}"/><path transform="translate({48 - w / 2:.2f} 84)" d="{d}" fill="{INK}"/>', "Studia"), PUBLIC)
    png(PUBLIC / "favicon.svg", PUBLIC / "favicon.png", 64, 64)
    png(BRAND / "icon.svg", PUBLIC / "app-icon.png", 512, 512)
    png(BRAND / "mark.svg", ROOT / "docs/logo.png", 480, 480)
    write("index.html", page(mark(), letter(), SWIPE))
    print("ok")


if __name__ == "__main__":
    main()
