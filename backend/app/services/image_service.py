import io
from PIL import Image, ImageDraw, ImageFont

def compress_image_to_target(
    image_bytes: bytes,
    target_kb: int,
    width: int = None,
    height: int = None
) -> io.BytesIO:
    img = Image.open(io.BytesIO(image_bytes))
    
    if img.mode in ("RGBA", "P"):
        img = img.convert("RGB")
        
    if width and height:
        img = img.resize((width, height), Image.Resampling.LANCZOS)
        
    low, high = 5, 95
    best_io = io.BytesIO()
    
    while low <= high:
        mid = (low + high) // 2
        temp_io = io.BytesIO()
        img.save(temp_io, format="JPEG", quality=mid, optimize=True)
        size_kb = temp_io.tell() / 1024
        
        if size_kb <= target_kb:
            best_io = temp_io
            low = mid + 1
        else:
            high = mid - 1
            
    if best_io.tell() == 0:
        img.save(best_io, format="JPEG", quality=10, optimize=True)
        
    best_io.seek(0)
    return best_io


def create_exam_photo(
    image_bytes: bytes,
    name: str = "",
    date_str: str = "",
    target_kb: int = 40
) -> io.BytesIO:
    img = Image.open(io.BytesIO(image_bytes))
    if img.mode in ("RGBA", "P"):
        img = img.convert("RGB")

    # स्टैंडर्ड पासपोर्ट रेशियो (350 x 450 px)
    img = img.resize((350, 450), Image.Resampling.LANCZOS)

    # अगर नाम या तारीख दी गई है, तो नीचे सफेद पट्टी पर लिखें
    if name.strip() or date_str.strip():
        strip_height = 70
        new_img = Image.new("RGB", (350, 450 + strip_height), "white")
        new_img.paste(img, (0, 0))
        draw = ImageDraw.Draw(new_img)

        try:
            font = ImageFont.truetype("arial.ttf", 18)
        except IOError:
            font = ImageFont.load_default()

        y_offset = 458
        if name.strip():
            draw.text((175, y_offset), name.strip().upper(), fill="black", font=font, anchor="mt")
            y_offset += 26
        if date_str.strip():
            draw.text((175, y_offset), f"DOP: {date_str.strip()}", fill="black", font=font, anchor="mt")

        img = new_img

    # अब इसे Target KB में कम्प्रेस करें
    out_buffer = io.BytesIO()
    img.save(out_buffer, format="JPEG", quality=90)
    return compress_image_to_target(out_buffer.getvalue(), target_kb)