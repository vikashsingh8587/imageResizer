import io
from PIL import Image
from pypdf import PdfWriter

def images_to_pdf_bytes(files_bytes: list[bytes]) -> io.BytesIO:
    images = []
    for content in files_bytes:
        img = Image.open(io.BytesIO(content))
        if img.mode in ("RGBA", "P"):
            img = img.convert("RGB")
        images.append(img)

    pdf_io = io.BytesIO()
    if images:
        images[0].save(
            pdf_io,
            format="PDF",
            save_all=True,
            append_images=images[1:]
        )
    pdf_io.seek(0)
    return pdf_io


def merge_pdfs_bytes(pdf_files_bytes: list[bytes]) -> io.BytesIO:
    merger = PdfWriter()
    for pdf_bytes in pdf_files_bytes:
        merger.append(io.BytesIO(pdf_bytes))

    output_io = io.BytesIO()
    merger.write(output_io)
    merger.close()
    output_io.seek(0)
    return output_io