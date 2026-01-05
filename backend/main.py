import logging
import os
import shutil
import uuid
import asyncio
from fastapi import FastAPI, File, UploadFile, HTTPException, BackgroundTasks, Form
from fastapi.responses import FileResponse, JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, Dict

# --- Conversion Libraries ---
from PIL import Image
from pdf2docx import Converter
try:
    from moviepy.editor import VideoFileClip
except ImportError:
    VideoFileClip = None
try:
    from docx2pdf import convert as docx_to_pdf
except ImportError:
    docx_to_pdf = None

# --- Configuration ---
app = FastAPI()

# Logging setup
logging.basicConfig(filename='backend_debug.log', level=logging.DEBUG, 
                    format='%(asctime)s - %(levelname)s - %(message)s')

# CORS setup
origins = [
    "*", # Allow all origins for production (or restrict to your domain later)
]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

TEMP_DIR = "temp_files"
os.makedirs(TEMP_DIR, exist_ok=True)

# --- Job State Management ---
class JobStatus(BaseModel):
    job_id: str
    status: str # 'queued', 'processing', 'done', 'error'
    progress: int # 0-100
    message: Optional[str] = None
    result_url: Optional[str] = None
    download_name: Optional[str] = None

# In-memory storage for jobs (cleared on restart)
jobs: Dict[str, dict] = {}

def update_job(job_id: str, status: str, progress: int = None, message: str = None, result_url: str = None, download_name: str = None):
    if job_id in jobs:
        jobs[job_id]["status"] = status
        if progress is not None:
            jobs[job_id]["progress"] = progress
        if message is not None:
             jobs[job_id]["message"] = message
        if result_url is not None:
            jobs[job_id]["result_url"] = result_url
        if download_name is not None:
            jobs[job_id]["download_name"] = download_name

def cleanup_file(path: str):
    try:
        if path and os.path.exists(path):
            os.remove(path)
    except Exception:
        pass

# --- Processing Logic ---

def process_job_sync(job_id: str, input_path: str, output_path: str, input_ext: str, target_format: str, is_compression: bool, url: str):
    try:
        update_job(job_id, "processing", 10, "Starting conversion...")

        # --- YOUTUBE LOGIC ---
        if url and target_format == "mp3":
            try:
                import yt_dlp
            except ImportError:
                 raise Exception("yt-dlp not installed")
            
            update_job(job_id, "processing", 20, "Downloading from YouTube...")
            
            def yt_progress_hook(d):
                if d['status'] == 'downloading':
                    try:
                        p = d.get('_percent_str', '0%').replace('%', '')
                        # Map 0-100 download to 20-80 job progress
                        prog = 20 + (float(p) * 0.6)
                        update_job(job_id, "processing", int(prog), f"Downloading: {d.get('_percent_str')}")
                    except:
                        pass
                elif d['status'] == 'finished':
                    update_job(job_id, "processing", 85, "Processing Audio...")

            ydl_opts = {
                'format': 'bestaudio/best',
                'outtmpl': os.path.join(TEMP_DIR, f"audio_{job_id}.%(ext)s"),
                'ffmpeg_location': r'C:\ffmpeg\ffmpeg.exe',
                'postprocessors': [{
                    'key': 'FFmpegExtractAudio',
                    'preferredcodec': 'mp3',
                    'preferredquality': '192',
                }],
                'progress_hooks': [yt_progress_hook],
                'quiet': True,
                'noplaylist': True # Ensure we only download the single video, not the whole playlist/mix
            }
            
            with yt_dlp.YoutubeDL(ydl_opts) as ydl:
                info = ydl.extract_info(url, download=True)
                _filename = ydl.prepare_filename(info)
                base, _ = os.path.splitext(_filename)
                final_path = base + ".mp3"
                
                # Check if file exists (it should)
                if os.path.exists(final_path):
                     output_path = final_path
                     output_filename = os.path.basename(output_path)
                     # Rename to safe output path if needed or just use this
                else:
                     raise Exception("Could not locate converted MP3 file")

            update_job(job_id, "done", 100, "Completed", result_url=f"/download/{os.path.basename(output_path)}", download_name=info.get('title', 'audio') + ".mp3")
            return

        # --- FILE CONVERSION LOGIC ---
        
        # 1. IMAGES
        image_formats = ["png", "jpg", "jpeg", "webp", "ico", "bmp", "tiff", "pdf"]
        if input_ext in ["png", "jpg", "jpeg", "webp", "bmp"] and target_format in image_formats:
            update_job(job_id, "processing", 50, "Processing Image...")
            with Image.open(input_path) as img:
                if target_format == "pdf":
                    if img.mode == "RGBA": img = img.convert("RGB")
                    img.save(output_path, "PDF", resolution=100.0)
                else:
                    if target_format in ["jpg", "jpeg"] and img.mode in ("RGBA", "P"):
                        img = img.convert("RGB")
                    
                    save_kwargs = {}
                    if is_compression or target_format in ["jpg", "jpeg", "png"]:
                        save_kwargs["optimize"] = True
                        if target_format in ["jpg", "jpeg"]:
                             save_kwargs["quality"] = 60 if is_compression else 95
                        if target_format == "png" and is_compression:
                             save_kwargs["compress_level"] = 9 
                            
                    img.save(output_path, **save_kwargs)
            update_job(job_id, "done", 100, "Completed", result_url=f"/download/{os.path.basename(output_path)}")
        
        # 2. PDF to WORD
        elif input_ext == "pdf" and target_format in ["docx", "doc"]:
            update_job(job_id, "processing", 30, "Initializing PDF Converter...")
            if not Converter: raise Exception("pdf2docx library not installed")
            cv = Converter(input_path)
            update_job(job_id, "processing", 60, "Converting pages...")
            cv.convert(output_path, start=0, end=None)
            cv.close()
            update_job(job_id, "done", 100, "Completed", result_url=f"/download/{os.path.basename(output_path)}")

        # 3. VIDEO to AUDIO
        elif input_ext in ["mp4", "mov", "avi"] and target_format in ["mp3", "wav"]:
            update_job(job_id, "processing", 30, "Extracting Audio...")
            if not VideoFileClip: raise Exception("moviepy library not installed")
            video = VideoFileClip(input_path)
            # Simplistic update
            if target_format == "mp3":
                video.audio.write_audiofile(output_path, logger=None)
            else:
                 video.audio.write_audiofile(output_path, logger=None)
            video.close()
            update_job(job_id, "done", 100, "Completed", result_url=f"/download/{os.path.basename(output_path)}")

        # 4. WORD to PDF
        elif input_ext in ["docx", "doc"] and target_format == "pdf":
            update_job(job_id, "processing", 50, "Converting Word Document...")
            try:
                if docx_to_pdf:
                    docx_to_pdf(input_path, output_path)
                else:
                    raise ImportError("docx2pdf not available")
            except:
                # COM Fallback
                import comtypes.client
                word = comtypes.client.CreateObject('Word.Application')
                doc = word.Documents.Open(os.path.abspath(input_path))
                doc.SaveAs(os.path.abspath(output_path), FileFormat=17)
                doc.Close()
                word.Quit()
            update_job(job_id, "done", 100, "Completed", result_url=f"/download/{os.path.basename(output_path)}")

        # 5. PPT to PDF
        elif input_ext in ["ppt", "pptx"] and target_format == "pdf":
             update_job(job_id, "processing", 50, "Converting Presentation...")
             try:
                import comtypes.client
                powerpoint = comtypes.client.CreateObject("PowerPoint.Application")
                # powerpoint.Visible = 1 # Sometimes required
                deck = powerpoint.Presentations.Open(os.path.abspath(input_path))
                deck.SaveAs(os.path.abspath(output_path), 32)
                deck.Close()
                powerpoint.Quit()
             except Exception as e:
                 try: powerpoint.Quit() 
                 except: pass
                 raise e
             update_job(job_id, "done", 100, "Completed", result_url=f"/download/{os.path.basename(output_path)}")

        else:
            raise Exception(f"Conversion from {input_ext} to {target_format} is not supported yet.")

    except Exception as e:
        print(f"Job {job_id} failed: {e}")
        update_job(job_id, "error", 0, str(e))

@app.post("/convert")
async def convert_file(
    background_tasks: BackgroundTasks,
    file: UploadFile = File(None),
    url: str = Form(None),
    target_format: str = Form(...)
):
    job_id = str(uuid.uuid4())
    jobs[job_id] = {
        "job_id": job_id,
        "status": "queued",
        "progress": 0,
        "message": "Queued",
        "result_url": None
    }

    # Normalize inputs
    target_format = target_format.lower().strip(".")
    aliases = {
            "word": "docx", "excel": "xlsx", "powerpoint": "pptx", "ppt": "pptx",
            "image": "png", "audio": "mp3", "video": "mp4",
            "compress-jpg": "jpg", "compress-png": "png"
    }
    is_compression = False
    if target_format in ["compress-jpg", "compress-png"]:
            is_compression = True
            
    if target_format in aliases:
        target_format = aliases[target_format]

    input_path = None
    output_path = None
    input_ext = ""

    if url and target_format == "mp3":
        # No input file to save for YouTube
        pass
    elif file:
         filename_no_ext = os.path.splitext(file.filename)[0]
         input_ext = os.path.splitext(file.filename)[1].lower().strip(".")
         
         output_filename = f"{filename_no_ext}.{target_format}"
         if is_compression:
             output_filename = f"compressed_{filename_no_ext}.{target_format}"
         
         # Use unique filenames to prevent collisions
         unique_suffix = f"_{job_id[:8]}" 
         input_path = os.path.join(TEMP_DIR, f"{filename_no_ext}{unique_suffix}.{input_ext}")
         output_path = os.path.join(TEMP_DIR, f"{os.path.splitext(output_filename)[0]}{unique_suffix}.{target_format}")

         with open(input_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
    else:
        raise HTTPException(status_code=400, detail="No file or URL provided")

    # Start Background Task
    background_tasks.add_task(process_job_sync, job_id, input_path, output_path, input_ext, target_format, is_compression, url)
    
    return {"job_id": job_id}

@app.get("/status/{job_id}")
async def get_status(job_id: str):
    if job_id not in jobs:
        raise HTTPException(status_code=404, detail="Job not found")
    return jobs[job_id]

@app.get("/download/{filename}")
async def download_file(filename: str, background_tasks: BackgroundTasks):
    from urllib.parse import unquote
    filename = unquote(filename)
    file_path = os.path.join(TEMP_DIR, filename)
    
    print(f"DEBUG: Download request for '{filename}'. Resolved path: '{file_path}'")
    if os.path.exists(file_path):
        # Schedule file deletion after response is sent
        background_tasks.add_task(cleanup_file, file_path)
        return FileResponse(file_path, filename=filename)
    
    # Debug info
    print(f"DEBUG: File not found. Directory listing for {TEMP_DIR}:")
    try:
        print(os.listdir(TEMP_DIR))
    except:
        print("Could not list directory")
        
    raise HTTPException(status_code=404, detail="File not found")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
