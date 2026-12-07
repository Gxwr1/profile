---
title: "Defect Detection System"
summary: "Automated image-based visual defect inspection pipeline using YOLO, OpenCV, MongoDB, and instant email alerts."
client: "Computer Vision Pipeline"
role: "AI / Computer Vision Engineer"
year: "2025"
category: "Computer Vision"
stack: ["Python", "YOLO", "OpenCV", "MongoDB", "Google Apps Script"]
theme: "emerald"
variant: "telemetry"
urlLabel: "yolo · opencv · mongodb"
outcome: "Real-time image defect classification with automated email alerting"
featured: true
image: "/img/projects/defect.jpg"
order: 2
---

## Overview

An active computer vision quality-inspection system that analyzes product imagery using **YOLO** and **OpenCV**, logs inspection metadata into **MongoDB**, and dispatches automated alert notifications via **Google Apps Script** whenever a defect is detected.

## Pipeline Architecture

- **Detection & Preprocessing:** OpenCV handles frame normalization and region extraction before running YOLO object/defect inference in Python.
- **Persistent Audit Trail:** Inspection timestamps, confidence scores, and defect categories are stored in MongoDB for traceability.
- **Automated Alerting:** Triggers immediate structured email notifications via Apps Script so operators can intervene right away.
