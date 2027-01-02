"""Regenera los cinco troqueles SVG de Proceso a partir de sus cortes comunes."""

from pathlib import Path


def cut(start, end, normal):
    """Orienta la misma pestaña sobre una línea horizontal o vertical."""
    direction = tuple((b > a) - (b < a) for a, b in zip(start, end))
    center = tuple((a + b) // 2 for a, b in zip(start, end))

    def point(u, v):
        return tuple(c + u * d + v * n for c, d, n in zip(center, direction, normal))

    return [
        (start, point(-26, 0)),
        (point(-26, 0), point(-18, 0), point(-17, 4), point(-20, 12)),
        (point(-20, 12), point(-31, 38), point(31, 38), point(20, 12)),
        (point(20, 12), point(17, 4), point(18, 0), point(26, 0)),
        (point(26, 0), end),
    ]


def reverse(segments):
    return [segment[::-1] for segment in reversed(segments)]


def path(segments):
    def xy(point):
        return " ".join(map(str, point))

    result = "M" + xy(segments[0][0])
    for segment in segments:
        result += ("L" if len(segment) == 2 else "C") + " ".join(map(xy, segment[1:]))
    return result + "Z"


# Medidas de destino en el tablero de 400 × 400, desde la esquina superior izquierda.
top_left = [((16, 150), (16, 50)), ((16, 50), (16, 31), (31, 16), (50, 16)),
            ((50, 16), (200, 16))]
top_right = [((200, 16), (350, 16)), ((350, 16), (369, 16), (384, 31), (384, 50)),
             ((384, 50), (384, 150))]
bottom = [((384, 282), (384, 350)), ((384, 350), (384, 369), (369, 384), (350, 384)),
          ((350, 384), (50, 384)), ((50, 384), (31, 384), (16, 369), (16, 350)),
          ((16, 350), (16, 282))]
upper_joint = cut((200, 16), (200, 150), (1, 0))
middle_joint = cut((200, 150), (200, 282), (1, 0))
upper_left = cut((16, 150), (200, 150), (0, 1))
upper_right = cut((200, 150), (384, 150), (0, 1))
lower_left = cut((16, 282), (200, 282), (0, 1))
lower_right = cut((200, 282), (384, 282), (0, -1))

tiles = [
    top_left + upper_joint + reverse(upper_left),
    top_right + reverse(upper_right) + reverse(upper_joint),
    upper_left + middle_joint + reverse(lower_left) + [((16, 282), (16, 150))],
    upper_right + [((384, 150), (384, 282))] + reverse(lower_right) + reverse(middle_joint),
    lower_left + lower_right + bottom,
]

if __name__ == "__main__":
    shapes = []
    for index, segments in enumerate(tiles, start=1):
        assert all(a[-1] == b[0] for a, b in zip(segments, segments[1:] + segments[:1]))
        shapes.append(f'                  <path id="puzzle-cut-{index}" d="{path(segments)}"/>')
    target = Path(__file__).resolve().parents[2] / "public/index.html"
    html = target.read_bytes()
    newline = b"\r\n" if b"\r\n" in html else b"\n"
    start = html.index(b"<!-- puzzle-contours:start -->") + len(b"<!-- puzzle-contours:start -->")
    end = html.rindex(b"<!-- puzzle-contours:end -->")
    target.write_bytes(html[:start] + newline + newline.join(s.encode() for s in shapes)
                       + newline + b"                  " + html[end:])
