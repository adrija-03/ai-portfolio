import os
from dotenv import load_dotenv
from groq import Groq

load_dotenv()

my_api_key = os.getenv("GROQ_API_KEY")

if not my_api_key:
    raise ValueError("API key is missing")

client = Groq(api_key=my_api_key) #creates a client that lets the app communicate with Groq

model = "openai/gpt-oss-120b"

def generate_response(system_prompt: str, user_message: str) -> str:
    """
    Sends the system prompt and user message to Groq
    and returns the generated response.
    """

    response = client.chat.completions.create( 
        model=model,
        messages=[
            {
                "role": "system",
                "content": system_prompt
            },
            {
                "role": "user",
                "content": user_message
            }
        ],
        temperature=0.3,
        max_completion_tokens=500
    )

    return response.choices[0].message.content or ""