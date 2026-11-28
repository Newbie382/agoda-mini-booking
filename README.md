# 🏨 Agoda Mini Booking (Full-Stack Demo)

A full-stack hotel search and booking web application built to demonstrate a modern, scalable **Microservice & Backend-for-Frontend (BFF)** architecture inspired by enterprise travel platforms.

---

## 🏗️ System Architecture

Instead of having the frontend communicate directly with the core backend, this project implements a **BFF (Backend-for-Frontend)** layer to handle data aggregation, tax calculation, and UI-specific formatting.

```text
┌─────────────────────┐      ┌──────────────────────────┐      ┌───────────────────────┐
│   React + TS        │      │   Node.js + Express (TS) │      │   C# .NET 8 Web API   │
│   (Frontend UI)     │◄────►│   (BFF / Middleware)     │◄────►│   (Core Backend)      │
│   Port: 5173        │      │   Port: 4000             │      │   Port: 5153          │
└─────────────────────┘      └──────────────────────────┘      └───────────────────────┘