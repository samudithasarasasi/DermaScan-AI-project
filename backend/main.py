# ==========================================
# DERMASCAN AI - FASTAPI BACKEND
# ==========================================

import os
import io

import numpy as np
import tensorflow as tf

from PIL import Image
from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware

# Import Gemini AI Assistant Router
from assistant import router as assistant_router


# ==========================================
# 1. APPLICATION CONFIGURATION
# ==========================================

app = FastAPI(
    title="DermaScan AI API",
    description="AI-Based Skin Lesion Image Classification and AI Assistant",
    version="1.0.0"
)


# ==========================================
# 2. REGISTER AI ASSISTANT ROUTER
# ==========================================

app.include_router(assistant_router)


# ==========================================
# 3. CORS CONFIGURATION
# ==========================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ==========================================
# 4. MODEL CONFIGURATION
# ==========================================

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

MODEL_PATH = os.path.join(
    BASE_DIR,
    "models",
    "DermaScan_AI_Final_Model.keras"
)

IMG_SIZE = (224, 224)

CLASS_NAMES = [
    "akiec",
    "bcc",
    "bkl",
    "df",
    "mel",
    "nv",
    "vasc"
]


# ==========================================
# 5. LOAD TRAINED MODEL
# ==========================================

print("Loading DermaScan AI Model...")

if not os.path.exists(MODEL_PATH):
    raise FileNotFoundError(
        f"Model not found: {MODEL_PATH}"
    )

model = tf.keras.models.load_model(MODEL_PATH)

print("DermaScan AI Model Loaded Successfully!")


# ==========================================
# 6. ROOT ENDPOINT
# ==========================================

@app.get("/")
def home():

    return {
        "message": "Welcome to DermaScan AI API",
        "status": "Running",
        "model": "EfficientNetB0",
        "version": "1.0.0",
        "features": [
            "Skin Lesion Image Classification",
            "Gemini AI Assistant"
        ]
    }


# ==========================================
# 7. HEALTH CHECK ENDPOINT
# ==========================================

@app.get("/health")
def health_check():

    return {
        "status": "healthy",
        "model_loaded": model is not None,
        "model_name": "EfficientNetB0",
        "supported_classes": CLASS_NAMES,
        "assistant_enabled": True
    }


# ==========================================
# 8. IMAGE PREPROCESSING
# ==========================================

def preprocess_image(image_bytes):

    try:

        image = Image.open(
            io.BytesIO(image_bytes)
        )

        image = image.convert("RGB")

        image = image.resize(IMG_SIZE)

        image_array = np.array(
            image,
            dtype=np.float32
        )

        image_array = np.expand_dims(
            image_array,
            axis=0
        )

        return image_array

    except Exception as e:

        raise ValueError(
            f"Image preprocessing failed: {str(e)}"
        )


# ==========================================
# 9. SKIN LESION PREDICTION API
# ==========================================

@app.post("/predict")
async def predict_skin_lesion(
    file: UploadFile = File(...)
):

    # Validate image extension
    allowed_extensions = [
        ".jpg",
        ".jpeg",
        ".png"
    ]

    filename = file.filename or ""

    extension = os.path.splitext(filename)[1].lower()

    if extension not in allowed_extensions:

        raise HTTPException(
            status_code=400,
            detail="Only JPG, JPEG and PNG images are allowed."
        )

    # Read uploaded image
    image_bytes = await file.read()

    # Validate empty image
    if len(image_bytes) == 0:

        raise HTTPException(
            status_code=400,
            detail="Uploaded image is empty."
        )

    # Validate image size
    if len(image_bytes) > 10 * 1024 * 1024:

        raise HTTPException(
            status_code=413,
            detail="Image size must be below 10 MB."
        )

    try:

        # Preprocess image
        processed_image = preprocess_image(
            image_bytes
        )

        # Model prediction
        predictions = model.predict(
            processed_image,
            verbose=0
        )

        probabilities = predictions[0]

        # Get predicted class
        predicted_index = int(
            np.argmax(probabilities)
        )

        predicted_class = CLASS_NAMES[
            predicted_index
        ]

        confidence = float(
            probabilities[predicted_index] * 100
        )

        # Get all class scores
        all_predictions = {}

        for index, class_name in enumerate(CLASS_NAMES):

            all_predictions[class_name] = round(
                float(probabilities[index] * 100),
                2
            )

        return {

            "success": True,

            "filename": filename,

            "predicted_class": predicted_class,

            "confidence": round(confidence, 2),

            "all_predictions": all_predictions,

            "disclaimer": (
                "Educational and research support only. "
                "This result is not a medical diagnosis. "
                "Model scores are not confirmed disease probabilities."
            )

        }

    except HTTPException:

        raise

    except Exception as e:

        raise HTTPException(
            status_code=500,
            detail=f"Prediction failed: {str(e)}"
        )


# ==========================================
# 10. END OF DERMASCAN AI BACKEND
# ==========================================