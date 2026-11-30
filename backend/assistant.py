# ==========================================
# DERMASCAN AI - GEMINI AI ASSISTANT
# ==========================================

import os
import traceback

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field
from dotenv import load_dotenv

from google import genai
from google.genai import types


# ==========================================
# 1. ENVIRONMENT CONFIGURATION
# ==========================================

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

ENV_PATH = os.path.join(BASE_DIR, ".env")

load_dotenv(ENV_PATH, override=True)

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "").strip()

print("\n========== GEMINI CONFIGURATION ==========")

print("Environment File Found:", os.path.exists(ENV_PATH))
print("API Key Available:", bool(GEMINI_API_KEY))


# ==========================================
# 2. GEMINI CONFIGURATION
# ==========================================

MODEL_NAME = "gemini-3.5-flash-lite"

client = None

if GEMINI_API_KEY:

    try:

        client = genai.Client(
            api_key=GEMINI_API_KEY,
            http_options=types.HttpOptions(
                timeout=60000
            )
        )

        print("Gemini Client: Initialized Successfully")

    except Exception:

        print("Gemini Client Initialization Failed!")

        traceback.print_exc()

else:

    print("ERROR: GEMINI_API_KEY Not Found!")


print("==========================================\n")


# ==========================================
# 3. CREATE ROUTER
# ==========================================

router = APIRouter()


# ==========================================
# 4. SYSTEM INSTRUCTION
# ==========================================

SYSTEM_INSTRUCTION = """
You are DermaScan AI Assistant.

You are an educational skin health information assistant
for the DermaScan AI research application.

YOUR RESPONSIBILITIES:

1. Explain the seven HAM10000 skin lesion categories:

   - AKIEC
   - BCC
   - BKL
   - DF
   - MEL
   - NV
   - VASC

2. Explain AI skin image classification.

3. Explain model predictions and classification scores.

4. Provide general skin health education.

5. Provide safe general skin care information.

6. Support Sinhala and English languages.

7. Reply in the same language used by the user.

IMPORTANT MEDICAL SAFETY RULES:

- Never provide a medical diagnosis.
- Never claim that an AI prediction confirms a disease.
- Never interpret model scores as calibrated disease probabilities.
- Never prescribe medicines or treatment.
- Never recommend specific doctors.
- Never provide doctor-finder services.
- Never claim that an image alone can confirm a skin condition.
- Encourage users to seek advice from a qualified healthcare
  professional when a skin lesion changes, bleeds, grows,
  becomes painful, or causes concern.

If users ask for diagnosis or treatment, explain that
this assistant is for educational purposes only.

Keep responses clear, friendly and understandable.
"""


# ==========================================
# 5. REQUEST MODEL
# ==========================================

class ChatRequest(BaseModel):

    message: str = Field(
        min_length=1,
        max_length=4000
    )

    history: list[dict] = Field(
        default_factory=list
    )


# ==========================================
# 6. CHAT ENDPOINT
# ==========================================

@router.post("/assistant/chat")
def chat_with_assistant(request: ChatRequest):

    if not GEMINI_API_KEY:

        raise HTTPException(
            status_code=500,
            detail="Gemini API key is missing."
        )

    if client is None:

        raise HTTPException(
            status_code=500,
            detail="Gemini client is not initialized."
        )

    try:

        print("\n================================")
        print("DERMASCAN AI ASSISTANT")
        print("================================")

        print("Model:", MODEL_NAME)
        print("User Message:", request.message)
        print("Sending request to Gemini...")

        # ==================================
        # PREPARE CONVERSATION HISTORY
        # ==================================

        conversation = []

        for item in request.history[-12:]:

            if not isinstance(item, dict):
                continue

            role = item.get("role")

            message_text = item.get("text", "")

            if role not in ["user", "assistant"]:
                continue

            if not isinstance(message_text, str):
                continue

            message_text = message_text.strip()

            if not message_text:
                continue

            gemini_role = (
                "user"
                if role == "user"
                else "model"
            )

            conversation.append(
                types.Content(
                    role=gemini_role,
                    parts=[
                        types.Part.from_text(
                            text=message_text[:4000]
                        )
                    ]
                )
            )

        # ==================================
        # CURRENT USER MESSAGE
        # ==================================

        conversation.append(
            types.Content(
                role="user",
                parts=[
                    types.Part.from_text(
                        text=request.message.strip()
                    )
                ]
            )
        )

        # ==================================
        # GEMINI API REQUEST
        # ==================================

        response = client.models.generate_content(

            model=MODEL_NAME,

            contents=conversation,

            config=types.GenerateContentConfig(

                system_instruction=SYSTEM_INSTRUCTION,

                temperature=0.5,

                max_output_tokens=1500
            )
        )

        # ==================================
        # CHECK RESPONSE
        # ==================================

        if not response.text:

            print("Gemini returned an empty response.")

            raise HTTPException(
                status_code=502,
                detail="Gemini returned an empty response."
            )

        assistant_reply = response.text.strip()

        print("Gemini Response Received Successfully!")

        print("================================\n")

        return {
            "success": True,
            "reply": assistant_reply
        }

    except HTTPException:

        raise

    except Exception as error:

        print("\n================================")
        print("GEMINI API ERROR")
        print("================================")

        print("Error Type:", type(error).__name__)

        print("Error Message:", repr(error))

        traceback.print_exc()

        print("================================\n")

        raise HTTPException(
            status_code=500,
            detail="Gemini request failed. Check backend terminal."
        )


# ==========================================
# END OF DERMASCAN AI ASSISTANT
# ==========================================