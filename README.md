# Holiday Image Editor

[English](#overview) | [中文说明](#中文说明)

## Overview

**Holiday Image Editor** is a modern **React 19 + TypeScript + Vite** web application powered by the **Google Gemini API (`@google/genai`)** for interactive holiday photo editing with before/after visual comparison (`ImageComparator`).

### Tech Stack
- React 19 + TypeScript 5.8 + Vite 6
- `@google/genai` SDK (reads API key strictly from environment variable `GEMINI_API_KEY`)

### Quick Start

```bash
npm install
cp .env.example .env.local
# Set GEMINI_API_KEY in .env.local
npm run dev
```

### 中文说明

基于 React 19 + TypeScript + Vite 与 Google Gemini API 构建的节日图像编辑前端应用，支持前后对比视图（`ImageComparator`），所有 API 密钥均通过本地环境变量 `GEMINI_API_KEY` 注入。

## License

MIT License — see [LICENSE](./LICENSE).
