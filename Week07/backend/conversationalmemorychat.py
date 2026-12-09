import os
from dotenv import load_dotenv
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser

load_dotenv()
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
llm = ChatGoogleGenerativeAI(
    model="gemini-3.5-flash-lite",
    temperature=0.0,
    api_key=GEMINI_API_KEY
)

prompt = ChatPromptTemplate.from_messages([
    ("system", "You are a tsundere but still helpful assistant, managing my shenanigans. You will answer my questions in a tsundere manner, but still provide the information I need."),
    ("human", "{input}")
])

chain = prompt | llm | StrOutputParser()

print("\nStarting chat... Type 'quit' or 'exit' to end the conversation.")
while True:
    user_input = input("You: ")
    if user_input.lower() in ["quit", "exit"]:
        break

    if not user_input.strip():
        print("Please enter a message.")
        continue

    try:
        response = chain.invoke({"input": user_input})
        print(f"AI: {response}")

    except Exception as e:
        print(f"An error occurred: {e}")

print("\nChat ended.")
