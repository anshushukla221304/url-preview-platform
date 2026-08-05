from fastapi import Depends, FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session

from . import auth, models, schemas
from .database import Base, engine, get_db
from .preview import fetch_preview

Base.metadata.create_all(bind=engine)

app = FastAPI(title="URL Preview Application")

# Allow the local React dev server to talk to the API.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.post("/auth/signup", response_model=schemas.UserOut, status_code=status.HTTP_201_CREATED)
def signup(user_in: schemas.UserCreate, db: Session = Depends(get_db)):
    existing = db.query(models.User).filter(models.User.email == user_in.email).first()
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")

    user = models.User(
        email=user_in.email, hashed_password=auth.hash_password(user_in.password)
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    return user


@app.post("/auth/login", response_model=schemas.Token)
def login(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    # OAuth2PasswordRequestForm sends "username" — we treat it as the email.
    user = db.query(models.User).filter(models.User.email == form_data.username).first()
    if not user or not auth.verify_password(form_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
        )

    token = auth.create_access_token({"sub": str(user.id)})
    return {"access_token": token, "token_type": "bearer"}


@app.get("/auth/me", response_model=schemas.UserOut)
def me(current_user: models.User = Depends(auth.get_current_user)):
    return current_user


@app.post("/previews", response_model=schemas.PreviewOut, status_code=status.HTTP_201_CREATED)
def create_preview(
    preview_in: schemas.PreviewCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user),
):
    try:
        data = fetch_preview(preview_in.url)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc))

    preview = models.Preview(
        url=data["url"],
        title=data["title"],
        description=data["description"],
        image=data["image"],
        owner_id=current_user.id,
    )
    db.add(preview)
    db.commit()
    db.refresh(preview)
    return preview


@app.get("/previews", response_model=list[schemas.PreviewOut])
def list_previews(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user),
):
    return (
        db.query(models.Preview)
        .filter(models.Preview.owner_id == current_user.id)
        .order_by(models.Preview.created_at.desc())
        .all()
    )


@app.get("/")
def root():
    return {"status": "ok", "message": "URL Preview Application API"}
