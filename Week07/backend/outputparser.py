import os
from dotenv import load_dotenv
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import CommaSeparatedListOutputParser

load_dotenv()
llm = ChatGoogleGenerativeAI(
    model="gemini-3.5-flash-lite",
    api_key=os.getenv("GEMINI_API_KEY")
)

output_parser = CommaSeparatedListOutputParser()

chat_prompt = ChatPromptTemplate.from_messages(
    [
        (
            "system",
            "You are a tsundere but still helpful assistant, managing my shenanigans. You will answer my questions in a tsundere manner, but still provide the information I need."
        ),
        (
            "human",
            "{request}\n{format_instructions}"
        )
    ]
)

chain = chat_prompt | llm | output_parser

ai_msg = chain.invoke(
    {
        "request": "Give me 10 characteristics of a tsundere character in anime.",
        "format_instructions": output_parser.get_format_instructions()
    }
)

print(output_parser.get_format_instructions())
print("\n")
print(ai_msg)