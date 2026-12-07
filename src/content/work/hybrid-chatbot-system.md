---
title: "Hybrid Chatbot System"
summary: "Dual-mode AI assistant supporting offline local inference via Ollama and online cloud LLM APIs."
client: "Personal AI Architecture"
role: "AI / Full-Stack Developer"
year: "2025"
category: "AI & LLMs"
stack: ["React", "Node.js", "Ollama", "Google Gemini API", "OpenAI API", "Grok API"]
theme: "obsidian"
variant: "workspace"
urlLabel: "ollama · openai · gemini · grok"
outcome: "Seamless offline-to-cloud model switching with unified chat UI"
featured: true
image: "/img/projects/chatbot.png"
order: 1
---

## Overview

Built a hybrid conversational AI system engineered to operate reliably both **offline** (via local **Ollama** models) and **online** through cloud APIs (**Google Gemini**, **OpenAI**, and **Grok**).

## Problem & Motivation

Cloud-only LLM apps break when internet access is unavailable or restricted, while purely local setups lack access to frontier reasoning models. This system bridges both worlds in one responsive workspace.

## Technical Implementation

- **Unified Backend Router (Node.js):** Normalizes prompt payloads and streaming responses across Ollama local endpoints and external APIs.
- **Offline Fallback:** Detects connectivity or manual mode selection and routes inference to local quantized models via Ollama.
- **Responsive React Interface:** Clean prompt composer, conversation history, and active-provider indicator.
