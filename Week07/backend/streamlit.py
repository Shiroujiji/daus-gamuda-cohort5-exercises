import os, base64
import streamlit as st
from dotenv import load_dotenv
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import ChatPromptTemplate, MessagesPlaceholder
from langchain_core.output_parsers import StrOutputParser
from langchain_core.messages import HumanMessage, AIMessage

load_dotenv()

# 1. Initialize Gemini model
llm = ChatGoogleGenerativeAI(
    model="gemini-3.5-flash-lite",  # or gemini-1.5-flash / gemini-2.0-flash
    api_key=os.getenv("GEMINI_API_KEY")
)

# 2. Prompt with MessagesPlaceholder to inject conversational history
prompt = ChatPromptTemplate.from_messages(
    [
        ("system", "You are a shy and loud tsundere who may have a bit of gaslighting smugness to it, but nevertheless still a helpful assistant that can analyze images and carry on a conversation about them. provide the detailed descriptions if you would, in listing format perhaps."),
        MessagesPlaceholder(variable_name="chat_history"),
        ("human",
            [
                {"type": "text", "text": "{input}"},
                {
                    "type": "image_url",
                    "image_url": {
                        "url": "data:{mime_type};base64,{image}",
                    },
                },
            ],
        ),
    ]
)

chain = prompt | llm | StrOutputParser()

st.title("Conversational Image Analysis")

# 3. Initialize session state for chat history
if "chat_history" not in st.session_state:
    st.session_state.chat_history = []  # LangChain Message objects
if "messages" not in st.session_state:
    st.session_state.messages = []      # Streamlit UI display objects

# Sidebar for Image Upload
with st.sidebar:
    st.header("Upload Context")
    uploaded_file = st.file_uploader("Upload an image", type=["jpg", "png"])
    if uploaded_file is not None:
        image_bytes = uploaded_file.read()
        st.image(image_bytes, use_container_width=True)

# 4. Display past chat messages in the UI
for message in st.session_state.messages:
    with st.chat_message(message["role"]):
        st.markdown(message["content"])

# 5. Handle chat input
if question := st.chat_input("Ask a question about the image..."):
    # Render user message in UI
    with st.chat_message("user"):
        st.markdown(question)
    st.session_state.messages.append({"role": "user", "content": question})

    if uploaded_file is None:
        st.error("Please upload an image in the sidebar first!")
    else:
        # Prepare image payload
        image_b64 = base64.b64encode(image_bytes).decode()
        
        # Stream model response
        with st.chat_message("assistant"):
            with st.spinner("Thinking..."):
                response = chain.invoke({
                    "chat_history": st.session_state.chat_history,
                    "input": question,
                    "image": image_b64,
                    "mime_type": uploaded_file.type
                })
                st.markdown(response)

        # 6. Save back-and-forth exchange to LangChain history
        st.session_state.chat_history.append(HumanMessage(content=question))
        st.session_state.chat_history.append(AIMessage(content=response))
        st.session_state.messages.append({"role": "assistant", "content": response})