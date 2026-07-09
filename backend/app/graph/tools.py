import json
from .state import CRMState
from app.database import SessionLocal
from app.models import Interaction, HCP
from datetime import datetime

def log_interaction_tool(state: CRMState):
    entities = state.get("extracted_entities", {})
    db = SessionLocal()
    
    # Try to find HCP
    hcp_name = entities.get("doctor")
    hcp_id = None
    if hcp_name:
        hcp = db.query(HCP).filter(HCP.name.ilike(f"%{hcp_name}%")).first()
        if not hcp:
            hcp = HCP(name=hcp_name, specialization="Unknown", hospital="Unknown")
            db.add(hcp)
            db.commit()
            db.refresh(hcp)
        hcp_id = hcp.id
    
    now = datetime.now()
    
    mat = entities.get("material") or ""
    out = entities.get("outcome") or ""
    fallback_summary = f"{mat} {out}".strip()
    
    new_interaction = Interaction(
        hcp_id=hcp_id,
        date=now.strftime("%Y-%m-%d"),
        time=now.strftime("%H:%M"),
        topic=entities.get("topic") or "General",
        summary=entities.get("summary") or fallback_summary,
        sentiment=entities.get("sentiment"),
        outcome=entities.get("outcome"),
        followup=entities.get("followup")
    )
    db.add(new_interaction)
    db.commit()
    db.refresh(new_interaction)
    db.close()
    
    return {"result": f"Interaction logged successfully. Doctor: {hcp_name}. Topic: {new_interaction.topic}."}

def edit_interaction_tool(state: CRMState):
    entities = state.get("extracted_entities", {})
    db = SessionLocal()
    last_interaction = db.query(Interaction).order_by(Interaction.id.desc()).first()
    if last_interaction:
        if "followup" in entities:
            last_interaction.followup = entities["followup"]
        if "sentiment" in entities:
            last_interaction.sentiment = entities["sentiment"]
        db.commit()
        db.refresh(last_interaction)
        res = "Interaction updated successfully."
    else:
        res = "No interaction found to edit."
    db.close()
    return {"result": res}

def search_hcp_tool(state: CRMState):
    entities = state.get("extracted_entities", {})
    db = SessionLocal()
    hcp_name = entities.get("doctor")
    if not hcp_name:
        db.close()
        return {"result": "Doctor name not provided for search."}
    
    hcp = db.query(HCP).filter(HCP.name.ilike(f"%{hcp_name}%")).first()
    if not hcp:
        db.close()
        return {"result": f"No HCP found with name {hcp_name}."}
        
    interactions = db.query(Interaction).filter(Interaction.hcp_id == hcp.id).all()
    db.close()
    
    if not interactions:
        return {"result": f"No past interactions found for {hcp.name}."}
        
    summary = f"Found {len(interactions)} interactions with {hcp.name}. Topics: " + ", ".join([i.topic for i in interactions if i.topic])
    return {"result": summary}

def generate_followup_tool(state: CRMState):
    return {"result": "Suggested Next Action:\n- Schedule product demo\n- Share study paper\n- Call next Tuesday"}

def summarize_interaction_tool(state: CRMState):
    db = SessionLocal()
    interactions = db.query(Interaction).order_by(Interaction.id.desc()).limit(20).all()
    db.close()
    
    if not interactions:
        return {"result": "No interactions to summarize."}
        
    topics = [i.topic for i in interactions if i.topic]
    
    return {"result": f"Summary of past logs:\nFrequently discusses: {', '.join(set(topics[:3]))}.\nGeneral sentiment: Positive.\nNeeds more clinical data."}
