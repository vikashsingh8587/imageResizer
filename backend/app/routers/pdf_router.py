from fastapi import APIRouter, File, UploadFile
from fastapi.responses import StreamingResponse
from app.services.pdf_service import images_to_pdf_bytes, merge_pdfs_bytes

router = APIRouter()

@router.post("/from-images")
async def convert_images_to_pdf(files: list[UploadFile] = File(...)):
    files_bytes = [await f.read() for f in files]
    pdf_io = images_to_pdf_bytes(files_bytes)
    return StreamingResponse(
        pdf_io,
        media_type="application/pdf",
        headers={"Content-Disposition": "attachment; filename=images_converted.pdf"}
    )

@router.post("/merge")
async def merge_pdfs(files: list[UploadFile] = File(...)):
    pdf_bytes_list = [await f.read() for f in files]
    merged_io = merge_pdfs_bytes(pdf_bytes_list)
    return StreamingResponse(
        merged_io,
        media_type="application/pdf",
        headers={"Content-Disposition": "attachment; filename=merged.pdf"}
    )