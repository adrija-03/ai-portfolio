from app.services.llm_service import generate_response

system_prompt = """
You are an AI representative of a software engineer.
Answer professionally and concisely.
"""

user_message = "What technologies do you work with?"

answer = generate_response(system_prompt, user_message)

print("AI response")
print(answer)