const post = {
    blocks: [
        { type: "p", text: "All three are mature and fast enough for most products. They differ in how much they decide for you." },

        { type: "h2", text: "What's in the box" },
        { type: "table", head: ["", "Django", "Flask", "FastAPI"], rows: [
            ["Style", "Everything included", "Small core, add what you need", "API first, based on type hints"],
            ["Database layer", "Built-in ORM and migrations", "Your choice", "Your choice"],
            ["Admin site", "Built in", "Add-on", "Add-on"],
            ["Input validation", "Forms, or DRF serializers", "Add-on", "Built in with Pydantic"],
            ["API docs", "With DRF add-ons", "Add-on", "Automatic"],
        ] },

        { type: "h2", text: "The same endpoint three times" },
        { type: "code", lang: "python", code: `# FastAPI: the type hints validate the input and create the docs
from fastapi import FastAPI
from pydantic import BaseModel, Field

app = FastAPI()

class NewTask(BaseModel):
    title: str = Field(min_length=1, max_length=200)

@app.post("/tasks", status_code=201)
def create_task(task: NewTask):
    return {"id": 1, "title": task.title}` },
        { type: "code", lang: "python", code: `# Flask: simple and explicit, and you validate the input yourself
from flask import Flask, jsonify, request

app = Flask(__name__)

@app.post("/tasks")
def create_task():
    data = request.get_json(silent=True)
    title = data.get("title") if isinstance(data, dict) else None
    title = title.strip() if isinstance(title, str) else ""
    if not title:
        return jsonify(error="title is required"), 400
    return jsonify(id=1, title=title), 201` },
        { type: "code", lang: "python", code: `# Django: the model is the centre, and forms, admin and migrations follow from it
from django.db import models

class Task(models.Model):
    title = models.CharField(max_length=200)
    done = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]` },

        { type: "h2", text: "The async trap" },
        { type: "p", text: "In FastAPI, an async def endpoint runs on the event loop. If you call a blocking library inside it, every other request waits." },
        { type: "code", lang: "python", code: `import time
import asyncio

async def wrong():
    time.sleep(1)  # blocks the whole server

async def right():
    await asyncio.sleep(1)  # other requests run meanwhile` },
        { type: "p", text: "If your database driver isn't async, use a plain def endpoint. FastAPI then runs it in a thread for you." },

        { type: "h2", text: "The Django trap: too many queries" },
        { type: "p", text: "Looping over tasks and reading task.owner.name runs one query per task. Ask for the related rows up front with select_related for single objects, or prefetch_related for lists." },

        { type: "h2", text: "How to choose" },
        { type: "ul", items: [
            ["Django", "products with accounts, an admin site and a relational database. You move fast because the decisions are made."],
            ["FastAPI", "JSON APIs, machine learning services and async work."],
            ["Flask", "small services and prototypes, or when you want to choose every part."],
        ] },

        { type: "h2", text: "For all three" },
        { type: "ul", items: [
            ["Pin your dependencies", "with a lock file, in a virtual environment per project."],
            ["Don't deploy the development server", "use Gunicorn or Uvicorn behind a reverse proxy."],
            ["Read settings from the environment", "and fail at startup if one is missing."],
        ] },
    ],
};

export default post;
