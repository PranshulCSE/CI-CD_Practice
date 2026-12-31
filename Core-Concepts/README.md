# ⚙️ CI/CD Step 1: Core Concepts & GitHub Actions

> **Notes by :** Pranshul  
> **GitHub :** [https://github.com/PranshulCSE](https://github.com/PranshulCSE)

A beginner-friendly introduction to **Continuous Integration (CI)** and **Continuous Delivery / Deployment (CD)** using **GitHub Actions** to automate testing, building, and pushing Docker images.

---

## 📋 Table of Contents
1. [The Problem with Manual Deployments](#1-the-problem-with-manual-deployments)
2. [What Are CI and CD?](#2-what-are-ci-and-cd)
3. [The Factory Assembly Line Analogy](#3-the-factory-assembly-line-analogy)
4. [4 Core GitHub Actions Terms](#4-4-core-github-actions-terms)
5. [Required Folder Structure](#5-required-folder-structure)
6. [Your First Minimal Workflow (Preview)](#6-your-first-minimal-workflow-preview)
7. [Important Concept: Fresh Runner Machines](#7-important-concept-fresh-runner-machines)
8. [Is GitHub Actions Free?](#8-is-github-actions-free)

---

## 1. The Problem with Manual Deployments

Right now, your manual workflow looks like this:

```text
Write Code → docker build → docker tag → docker login → docker push → SSH into server & docker pull
```

Doing all of this manually leads to **three common mistakes**:
1. **Forgetting to rebuild:** You end up pushing an outdated image.
2. **Skipping tests:** Bugs get pushed straight into production.
3. **Inconsistency across teams:** With 5 developers, everyone builds, tags, and pushes differently.

**The Solution:** Let a robot handle everything. You simply run `git push`, and **GitHub Actions** takes care of testing, building, pushing, and deploying automatically.

---

## 2. What Are CI and CD?

| Term | Full Form | What It Does | In Your Docker Workflow |
| :--- | :--- | :--- | :--- |
| **CI** | **Continuous Integration** | Automatically verifies code on every push (lint, test, build). | Runs tests and builds the Docker image. |
| **CD** | **Continuous Delivery / Deployment** | Automatically ships code if checks pass (registry or server). | Pushes the image to Docker Hub and deploys it to a server. |

---

## 3. The Factory Assembly Line Analogy

Think of CI/CD as a **factory assembly line**:
- Raw material (**your code**) enters the line.
- Every station performs a quality check.
- If a check passes, it moves to the next station for packaging and dispatch.
- **If any station fails, the line stops immediately**—bad code never reaches production.

```text
git push
   │
   ▼
┌──────────┐   ┌──────────┐   ┌──────────────┐   ┌──────────┐
│   Test   │──►│  Build   │──►│   Push to    │──►│  Deploy  │
│   (CI)   │   │  Image   │   │  Docker Hub  │   │   (CD)   │
└──────────┘   └──────────┘   └──────────────┘   └──────────┘
   fail ──► stop immediately (nothing moves forward)
```

---

## 4. 4 Core GitHub Actions Terms

You only need to remember these four concepts to get started:

| Term | Meaning | Factory Analogy |
| :--- | :--- | :--- |
| **Workflow** | The entire automation pipeline defined in a `.yml` file. | The entire assembly line |
| **Trigger (`on`)** | What starts the automation (e.g., `push`, `pull_request`). | The start button |
| **Job** | A major stage of work (e.g., `test`, `build`, `deploy`). | A single station |
| **Step** | An individual command or action inside a job. | One task at a station |

---

## 5. Required Folder Structure

GitHub Actions automatically looks for workflow files in **one exact directory**—if placed anywhere else, they will not run:

```text
your-repo/
└── .github/
    └── workflows/
        └── ci.yml    # Filename can be anything, extension must be .yml or .yaml
```

---

## 6. Your First Minimal Workflow (Preview)

Here is a complete 9-line workflow example (just for understanding):

```yaml
name: My First Workflow

on: push                      # Trigger: run on every git push

jobs:
  hello:                      # Job name
    runs-on: ubuntu-latest    # Machine: GitHub's free Linux runner
    steps:
      - run: echo "Hello CI/CD"
```

Every time you push code:
1. GitHub spins up a brand-new Linux virtual machine (**runner**).
2. It executes each step defined in the job.
3. It destroys the machine when finished.
4. You see a **green checkmark** (success) or **red cross** (failure) in the repository's **Actions** tab.

---

## 7. Important Concept: Fresh Runner Machines

A GitHub runner starts as a **completely clean machine**. It does **not** initially contain:
- Your repository's source code
- Your project's dependencies (`node_modules`)
- Custom configurations or `.env` files

Because of this, the very first step in real workflows is always checking out your repository's code.

---

## 8. Is GitHub Actions Free?

- **Public repositories:** **Free and unlimited** runner minutes.
- **Private repositories:** Includes **thousands of free minutes per month** (more than enough for learning and personal projects).