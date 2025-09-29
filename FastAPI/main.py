from fastapi import FastAPI, Depends
import models
from sqlalchemy.orm import Session
from database import engine, SessionLocal
from pydantic import BaseModel
from typing import List, Annotated
from fastapi.middleware.cors import (
    CORSMiddleware,
)  # this is for front-end and back-end connection

app = FastAPI()

origins = [
    "http://localhost:3000",
]  # front-end server, so we created a new variable with the name origins that contains the URL of the front-end server

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)  # this will allow the front-end server to access the back-end server


class TransactionBase(BaseModel):
    description: str
    amount: float
    is_income: bool
    date: str
    category: str


class TransactionModel(TransactionBase):  # new class that inherits from TransactionBase
    id: int  # new attribute id that is an integer

    class Config:  # new class Config that is used to configure the model which is used to tell Pydantic to work with SQLAlchemy models
        orm_mode = True  # this will tell Pydantic to convert the SQLAlchemy models to Pydantic models


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


db_dependency = Annotated[Session, Depends(get_db)]
# new variable db_dependency that is used to annotate the db parameter in the path operation functions
# this will tell FastAPI to use the get_db function to get the database session and the annotated means that this is a dependency that will be injected into the path operation functions

models.Base.metadata.create_all(
    bind=engine
)  # this will create the tables in the database


# endpoints
@app.get("/transactions/", response_model=List[TransactionModel])
def read_transactions(db: db_dependency):
    transactions = db.query(models.transaction).all()
    return transactions  # this will return a list of transactions


@app.post(
    "/transactions/",
    response_model=TransactionModel,  # the response_model is used to tell FastAPI to use the TransactionModel to serialize the response
)  # this means that the response will be a list of TransactionModel and this will be converted to JSON also the response_model is used to tell FastAPI to use the TransactionModel to serialize the response
def create_transaction(tran: TransactionBase, db: db_dependency):
    db_transaction = models.transaction(
        **tran.dict()
    )  # unpacking the tran object to create a new transaction object
    db.add(db_transaction)  # adding the transaction to the database session
    db.commit()  # committing the transaction to the database
    db.refresh(
        db_transaction
    )  # refreshing the transaction to get the import ipdb; ipdb.set_trace()id
    return db_transaction
