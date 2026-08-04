#!/usr/bin/env python3
"""Split a big PDF into parts small enough to upload, keeping the text layer.

Printing a PDF back out to PDF usually rasterizes it — the pages still look
right but the selectable text is gone, and anything that reads the file then
gets nothing. This copies the page objects across instead, so the text
survives.

Parts are sized by megabytes, not page count: illustration-heavy chapters can
be many times denser than prose, so a fixed "every 80 pages" split produces
wildly uneven files.

    pip install pypdf
    python3 tools/split-pdf.py "Corrective Exercise Full Textbook 2.pdf"
    python3 tools/split-pdf.py book.pdf --max-mb 5 --outdir parts
"""
import argparse
import pathlib
import sys

try:
    from pypdf import PdfReader, PdfWriter
except ImportError:
    sys.exit("pypdf missing — install it with:  pip install pypdf")


def written_size(writer):
    """Bytes this writer would produce. Only a real serialization is honest:
    shared resources mean page sizes don't simply add up."""
    import io
    buf = io.BytesIO()
    writer.write(buf)
    return buf.tell()


def split(src, max_bytes, outdir):
    reader = PdfReader(src)
    total = len(reader.pages)
    stem = pathlib.Path(src).stem.replace("%20", " ").strip()
    outdir.mkdir(parents=True, exist_ok=True)

    parts, writer, first_page = [], PdfWriter(), 0

    def flush(last_page):
        if not len(writer.pages):
            return
        name = f"{stem} — part {len(parts) + 1} (p{first_page + 1}-{last_page + 1}).pdf"
        path = outdir / name
        with open(path, "wb") as fh:
            writer.write(fh)
        parts.append((path, first_page + 1, last_page + 1, path.stat().st_size))

    for i in range(total):
        writer.add_page(reader.pages[i])

        # One page already over budget can't be split further — let it be its
        # own oversized part rather than looping forever.
        if written_size(writer) > max_bytes and len(writer.pages) > 1:
            writer_pages = len(writer.pages)
            keep = PdfWriter()
            for p in range(writer_pages - 1):
                keep.add_page(reader.pages[first_page + p])
            writer = keep
            flush(i - 1)

            writer = PdfWriter()
            writer.add_page(reader.pages[i])
            first_page = i

    flush(total - 1)

    print(f"{src}: {total} pages -> {len(parts)} parts\n")
    for path, a, b, size in parts:
        flag = "  <-- still too big" if size > max_bytes else ""
        print(f"  {size / 1024 / 1024:5.1f} MB  p{a}-{b:<4} {path.name}{flag}")
    return parts


def main():
    ap = argparse.ArgumentParser(description=__doc__,
                                 formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("pdf")
    ap.add_argument("--max-mb", type=float, default=8.0,
                    help="target max size per part in MB (default 8, safely "
                         "under a 10 MB upload cap)")
    ap.add_argument("--outdir", default="split", help="output folder (default: ./split)")
    args = ap.parse_args()

    if not pathlib.Path(args.pdf).exists():
        sys.exit(f"no such file: {args.pdf}")

    split(args.pdf, int(args.max_mb * 1024 * 1024), pathlib.Path(args.outdir))
    print("\nUpload these to Drive and the text will extract cleanly.")


if __name__ == "__main__":
    main()
