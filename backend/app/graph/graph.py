from langgraph.graph import StateGraph, END
from .state import CRMState
from .tools import (
    log_interaction_tool,
    edit_interaction_tool,
    search_hcp_tool,
    generate_followup_tool,
    summarize_interaction_tool
)
from langchain_groq import ChatGroq
import json
import os
from dotenv import load_dotenv
import re

# Force load .env from backend root
dotenv_path = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(__file__))), '.env')
load_dotenv(dotenv_path)

api_key = os.getenv("GROQ_API_KEY")

# Require GROQ_API_KEY in environment
llm = ChatGroq(model="gemma2-9b-it", temperature=0, api_key=api_key)

def intent_node(state: CRMState):
    prompt = f"""You are an AI CRM assistant for pharmaceutical sales representatives.
Given the user input, detect the intent from the following options:
- log_interaction
- edit_interaction
- search_hcp
- generate_followup
- summarize_interaction
- unknown

Also extract or infer relevant entities based on the context:
- doctor (name of the HCP)
- topic (main discussion topic)
- material (any materials presented)
- sentiment (positive, negative, neutral)
- outcome (what was the result of the meeting? Infer a concise outcome if not explicitly stated)
- followup (next steps)
- summary (a short 1-2 sentence summary of the interaction)

Return JSON ONLY with keys 'intent' and 'entities'. Make sure the 'entities' dictionary includes 'outcome' and 'summary'.
User input: {state['user_input']}
"""
    try:
        response = llm.invoke(prompt)
        match = re.search(r'\{.*\}', response.content, re.DOTALL)
        if match:
            data = json.loads(match.group(0))
        else:
            data = json.loads(response.content)
        return {"intent": data.get("intent", "unknown"), "extracted_entities": data.get("entities", {})}
    except Exception as e:
        return {"intent": "unknown", "extracted_entities": {}}

def decision_node(state: CRMState):
    intent = state.get("intent", "unknown")
    valid_intents = ["log_interaction", "edit_interaction", "search_hcp", "generate_followup", "summarize_interaction"]
    if intent in valid_intents:
        return intent
    return "unknown"

def create_graph():
    workflow = StateGraph(CRMState)
    
    workflow.add_node("intent_node", intent_node)
    workflow.add_node("log_interaction", log_interaction_tool)
    workflow.add_node("edit_interaction", edit_interaction_tool)
    workflow.add_node("search_hcp", search_hcp_tool)
    workflow.add_node("generate_followup", generate_followup_tool)
    workflow.add_node("summarize_interaction", summarize_interaction_tool)
    
    workflow.set_entry_point("intent_node")
    
    workflow.add_conditional_edges(
        "intent_node",
        decision_node,
        {
            "log_interaction": "log_interaction",
            "edit_interaction": "edit_interaction",
            "search_hcp": "search_hcp",
            "generate_followup": "generate_followup",
            "summarize_interaction": "summarize_interaction",
            "unknown": END
        }
    )
    
    workflow.add_edge("log_interaction", END)
    workflow.add_edge("edit_interaction", END)
    workflow.add_edge("search_hcp", END)
    workflow.add_edge("generate_followup", END)
    workflow.add_edge("summarize_interaction", END)
    
    return workflow.compile()

app_graph = create_graph()
