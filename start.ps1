echo "Starting AI CRM HCP..."
Start-Process powershell -ArgumentList "-NoExit -Command `"cd backend; .\venv\Scripts\Activate.ps1; uvicorn app.main:app --reload`""
Start-Process powershell -ArgumentList "-NoExit -Command `"cd frontend; npm run dev`""
echo "Services started in new windows!"
