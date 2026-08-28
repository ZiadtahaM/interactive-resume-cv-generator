# Interactive Resume & CV Generator

This repository contains a TypeScript/React resume-template generator intended to create a customizable professional profile and support PDF-oriented export workflows.

## Current source

| File | Role |
|---|---|
| `resume_template_generator.tsx` | Main interactive resume-template generator component |

## Development note

The repository currently contains the core component rather than a complete application scaffold. To run it as a product, place the component in a React/TypeScript host application, add a build configuration, and test the export path against real browser print/PDF behavior.

## Product and privacy guidance

Treat resume content as personal information. Avoid committing private addresses, phone numbers, or application answers. A production version should provide local-first form handling, accessible templates, print styles, and a deliberate export test matrix for Chrome, Firefox, Safari, and mobile.

