from fastapi import APIRouter, File, UploadFile, Form
from fastapi.responses import StreamingResponse
from app.services.image_service import compress_image_to_target, create_exam_photo

router = APIRouter()

@router.post("/compress")
async def compress_image(
    file: UploadFile = File(...),
    target_kb: int = Form(50),
    width: int = Form(None),
    height: int = Form(None)
):
    content = await file.read()
    output_io = compress_image_to_target(content, target_kb, width, height)
    return StreamingResponse(
        output_io,
        media_type="image/jpeg",
        headers={"Content-Disposition": f"attachment; filename=compressed_{target_kb}kb.jpg"}
    )

@router.post("/exam-photo")
async def exam_photo(
    file: UploadFile = File(...),
    name: str = Form(""),
    date_str: str = Form(""),
    target_kb: int = Form(40)
):
    content = await file.read()
    output_io = create_exam_photo(content, name, date_str, target_kb)
    return StreamingResponse(
        output_io,
        media_type="image/jpeg",
        headers={"Content-Disposition": "attachment; filename=exam_photo.jpg"}
    )