#!/usr/bin/env python3
"""Generate a QR code PNG for the published CyberPower Terra redirect URL."""

import argparse
import sys


def build_parser():
    parser = argparse.ArgumentParser(
        description="Generate a QR code PNG for the CyberPower Terra download page."
    )
    parser.add_argument("url", help="The final published URL to encode.")
    parser.add_argument(
        "output",
        nargs="?",
        default="cyberpower-terra-qr.png",
        help="Output PNG filename. Default: cyberpower-terra-qr.png",
    )
    return parser


def main():
    parser = build_parser()
    args = parser.parse_args()

    try:
      import qrcode
    except ImportError:
        print(
            'Missing dependency. Install it with: python -m pip install "qrcode[pil]"',
            file=sys.stderr,
        )
        return 1

    qr = qrcode.QRCode(
        version=None,
        error_correction=qrcode.constants.ERROR_CORRECT_M,
        box_size=10,
        border=4,
    )
    qr.add_data(args.url)
    qr.make(fit=True)

    image = qr.make_image(fill_color="black", back_color="white")
    image.save(args.output)
    print(f"QR code saved to {args.output}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
