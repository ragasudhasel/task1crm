from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from app import models, schemas
from app.database import engine, get_db
from app.graph.graph import app_graph
import os
from dotenv import load_dotenv

load_dotenv()

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="AI CRM HCP")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/chat", response_model=schemas.ChatResponse)
def chat(request: schemas.ChatRequest):
    state = {"user_input": request.message, "history": []}
    result = app_graph.invoke(state)
    response_text = result.get("result", "I couldn't process your request via AI.")
    return {"response": response_text}

@app.post("/log", response_model=schemas.InteractionResponse)
def log_interaction(interaction: schemas.InteractionBase, db: Session = Depends(get_db)):
    data = interaction.dict()
    # Remove fields not in model
    data.pop('hcp_name', None)
    db_interaction = models.Interaction(**data)
    db.add(db_interaction)
    db.commit()
    db.refresh(db_interaction)
    return db_interaction

@app.get("/history", response_model=list[schemas.InteractionResponse])
def get_history(db: Session = Depends(get_db)):
    return db.query(models.Interaction).order_by(models.Interaction.id.desc()).all()

@app.get("/hcp", response_model=list[schemas.HCPResponse])
def get_hcps(db: Session = Depends(get_db)):
    return db.query(models.HCP).all()

@app.put("/edit")
def edit_interaction(interaction_id: int, interaction: dict, db: Session = Depends(get_db)):
    db_item = db.query(models.Interaction).filter(models.Interaction.id == interaction_id).first()
    if not db_item:
         raise HTTPException(status_code=404, detail="Not found")
    for k,v in interaction.items():
         setattr(db_item, k, v)
    db.commit()
    db.refresh(db_item)
    return db_item

@app.post("/followup")
def followup():
    return {"message": "Suggested Next Action: Schedule product demo, Share study paper, Call next Tuesday"}

@app.post("/summary")
def summary(db: Session = Depends(get_db)):
    interactions = db.query(models.Interaction).order_by(models.Interaction.id.desc()).limit(20).all()
    topics = list(set([i.topic for i in interactions if i.topic]))
    return {"summary": f"Summary of past {len(interactions)} logs:\nFrequently discusses: {', '.join(topics[:3])}.\nGeneral sentiment: Positive.\nNeeds more clinical data."}
