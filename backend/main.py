from fastapi.middleware.cors import CORSMiddleware

from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import func
from datetime import timedelta

from models import User, HealthProfile, YogaSession, Feedback
from schemas import HealthProfileCreate, HealthProfileResponse,YogaSessionResponse,YogaSessionCreate,FeedbackCreate, FeedbackResponse
from auth import get_current_user
from utils import calculate_calories


from yoga_recommender import YogaRecommender

from database import engine, SessionLocal
from models import Base, User
from schemas import UserCreate, UserLogin, Token
from auth import hash_password, verify_password, create_access_token


app = FastAPI(title="AI Yoga Coach Backend")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # use frontend URL in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


recommender = YogaRecommender()


Base.metadata.create_all(bind=engine)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@app.get("/")
def root():
    return {"status": "Backend running"}


@app.post("/register")
def register(user: UserCreate, db: Session = Depends(get_db)):
    existing_user = db.query(User).filter(User.email == user.email).first()
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")

    new_user = User(
    name=user.name,
    email=user.email,
    hashed_password=user.password,
    age=user.age,
    gender=user.gender,
    yoga_experience=user.yoga_experience
)

    

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return {"message": "User registered successfully"}


@app.post("/login", response_model=Token)
def login(user: UserLogin, db: Session = Depends(get_db)):
    db_user = db.query(User).filter(User.email == user.email).first()
    if not db_user or not verify_password(user.password, db_user.hashed_password):
        raise HTTPException(status_code=401, detail="Invalid credentials")

    access_token = create_access_token(
        data={"sub": db_user.email},
        expires_delta=timedelta(minutes=60)
    )

    return {
        "access_token": access_token,
        "token_type": "bearer"
    }


@app.post("/health-profile", response_model=HealthProfileResponse)
def create_or_update_health_profile(
    data: HealthProfileCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    profile = db.query(HealthProfile).filter(
        HealthProfile.user_id == current_user.id
    ).first()

    if profile:
        profile.issue_type = data.issue_type
        profile.issue_description = data.issue_description
        profile.has_injury = data.has_injury
        profile.injury_description = data.injury_description
    else:
        profile = HealthProfile(
            user_id=current_user.id,
            issue_type=data.issue_type,
            issue_description=data.issue_description,
            has_injury=data.has_injury,
            injury_description=data.injury_description
        )
        db.add(profile)

    db.commit()
    db.refresh(profile)
    return profile


@app.get("/health-profile", response_model=HealthProfileResponse)
def get_health_profile(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    profile = db.query(HealthProfile).filter(
        HealthProfile.user_id == current_user.id
    ).first()

    if not profile:
        raise HTTPException(status_code=404, detail="Health profile not found")

    return profile




@app.post("/recommend-yoga")
def recommend_yoga(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    profile = db.query(HealthProfile).filter(
        HealthProfile.user_id == current_user.id
    ).first()

    if not profile:
        return {"error": "Health profile not found"}

    recommendations = recommender.recommend(
        issue_description=profile.issue_description,
        has_injury=profile.has_injury
    )

    return {
        "user": current_user.name,
        "recommendations": recommendations
    }



@app.post("/yoga-session", response_model=YogaSessionResponse)
def create_yoga_session(
    session: YogaSessionCreate,
    db: Session = Depends(get_db),
    current_user = Depends(get_current_user)
):
    calories = calculate_calories(session.duration_seconds)

    yoga_session = YogaSession(
        user_id=current_user.id,
        pose_name=session.pose_name,
        duration_seconds=session.duration_seconds,
        avg_confidence=session.avg_confidence,
        calories_burned=calories
    )

    db.add(yoga_session)
    db.commit()
    db.refresh(yoga_session)

    return yoga_session


@app.get("/my-sessions", response_model=list[YogaSessionResponse])
def my_sessions(
    db: Session = Depends(get_db),
    current_user = Depends(get_current_user)
):
    return db.query(YogaSession).filter(
        YogaSession.user_id == current_user.id
    ).all()


@app.post("/feedback", response_model=FeedbackResponse)
def submit_feedback(
    feedback: FeedbackCreate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    session = db.query(YogaSession).filter(
        YogaSession.id == feedback.session_id,
        YogaSession.user_id == current_user.id
    ).first()

    if not session:
        return {"error": "Yoga session not found"}

    fb = Feedback(
        session_id=session.id,
        relieved=feedback.relieved,
        pain_before=feedback.pain_before,
        pain_after=feedback.pain_after,
        comments=feedback.comments
    )

    db.add(fb)
    db.commit()
    db.refresh(fb)

    return fb

@app.get("/progress")
def get_user_progress(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    total_sessions = db.query(YogaSession).filter(
        YogaSession.user_id == current_user.id
    ).count()

    total_calories = db.query(
        func.coalesce(func.sum(YogaSession.calories_burned), 0)
    ).filter(
        YogaSession.user_id == current_user.id
    ).scalar()

    pain_stats = db.query(
        func.avg(Feedback.pain_before - Feedback.pain_after)
    ).join(YogaSession).filter(
        YogaSession.user_id == current_user.id
    ).scalar()

    return {
        "user": current_user.name,
        "total_sessions": total_sessions,
        "total_calories_burned": round(total_calories, 2),
        "average_pain_improvement": round(pain_stats or 0, 2)
    }
    
@app.get("/session-history")
def session_history(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    sessions = db.query(YogaSession).filter(
        YogaSession.user_id == current_user.id
    ).order_by(YogaSession.created_at.asc()).all()

    return [
        {
            "pose": s.pose_name,
            "duration": s.duration_seconds,
            "calories": s.calories_burned,
            "confidence": s.avg_confidence,
            "date": s.created_at
        }
        for s in sessions
    ]