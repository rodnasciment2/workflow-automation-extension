# Workflow Automation Extension

![Version](https://img.shields.io/badge/version-1.1.0-blue)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow)
![Manifest](https://img.shields.io/badge/Chrome-Manifest_V3-blue)
![Tests](https://img.shields.io/badge/tests-12_passed-brightgreen)

**Browser-based workflow automation for customer support.**

## Overview

This project was inspired by a real operational challenge: repetitive manual tasks across customer support platforms.

The solution demonstrates how browser extensions can streamline workflows, standardize records and reduce repetitive data entry.

## Features

- Automated data extraction.
- Cross-platform workflow automation.
- Automatic form filling.
- Standardized support templates.
- Local data persistence.
- Scheduled ranking updates.
- Configurable employee days off.
- Animated notifications.
- Automated unit tests.

## Technologies

- JavaScript
- Chrome Extensions API
- Manifest V3
- DOM Manipulation
- Regular Expressions
- Service Workers
- Chrome Storage API
- Chrome Alarms API
- HTML5 & CSS3

## Architecture

```mermaid
flowchart TD
    A[Support Interface] --> B[Content Script]
    B --> C[Service Worker]
    C <--> D[(Chrome Storage)]
    C --> E[Content Script]
    E --> F[Records Interface]
    G[Chrome Alarms] --> C
```

## Installation

1. Clone or download this repository.
2. Start a local server:

```bash
python -m http.server 8000 --bind 127.0.0.1
```

Windows alternative:

```powershell
py -m http.server 8000 --bind 127.0.0.1
```

3. Open `chrome://extensions`.
4. Enable Developer Mode.
5. Select Load unpacked.
6. Select the project folder.
7. Open:

http://127.0.0.1:8000/demo/atendimento.html

Prepare a support record, open the records interface and test automatic form filling.

## Automated Tests

Requires Node.js 18 or later.

```bash
node --test tests/*.test.js
```

12 unit tests passed during version 1.1.0 validation.

## Version History

| Version | Description |
|---|---|
| 1.0.0 | Core workflow automation |
| 1.1.0 | Configurable days off and animated notifications |

## Sobre o projeto

Extensão desenvolvida para demonstrar a automação de processos operacionais de atendimento, integração entre interfaces e redução de tarefas repetitivas.

O projeto utiliza um ambiente independente, dados fictícios e três fluxos genéricos de atendimento.

## Security and Privacy

This is an independent demonstration. All customer information, employee rankings and schedules are synthetic. No corporate production systems or confidential records are accessed.

## Author

**Anderson Rodrigo**

[GitHub Profile](https://github.com/rodnasciment2)