
import os
from dotenv import load_dotenv
from google import genai
from google.genai import types, errors

# Load environment variables
load_dotenv()

api_key = os.getenv("GEMINI_API_KEY")

if not api_key:
    raise ValueError("GEMINI_API_KEY not found in .env")

# Configure automatic retries
retry_options = types.HttpRetryOptions(
    attempts=4,
    initial_delay=2,
    max_delay=15,
    exp_base=2,
    http_status_codes=[408, 429, 500, 502, 503, 504, 529]
)

# Create Gemini client
client = genai.Client(
    api_key=api_key,
    http_options=types.HttpOptions(
        timeout=60000,
        retry_options=retry_options
    )
)

# Test Gemini connection
try:
    print("Connecting to Gemini...")
    print("Please wait...")

    response = client.models.generate_content(
        model="gemini-3.5-flash-lite",
        contents="Hello Margaret! Introduce yourself in two sentences.",
        config=types.GenerateContentConfig(
            max_output_tokens=100
        )
    )

    print("\nSUCCESS! Gemini is connected.")
    print("--------------------------------")
    print(response.text)

except errors.APIError as error:
    print("\nGemini API Error")
    print("Error code:", error.code)
    print("Message:", error.message)

except Exception as error:
    print("\nUnexpected Error:", type(error).__name__)
    print(str(error))
