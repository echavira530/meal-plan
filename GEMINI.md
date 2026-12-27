# GEMINI.md — Meal Plan (`echavira530/meal-plan`)

## Repository & Runtime Context
- **Path:** `C:\Projects\mealplan-ios`
- **Primary app file:** `index.html` (static web app deployed via GitHub Pages)
- **Node.js runtime:** Managed via `fnm` and pinned to **Node 22** via `.node-version` (`22`, UTF-8 no-BOM).
- **Shell environment:** Windows PowerShell 5.1 (`pwsh` 7 flags like `-Encoding utf8NoBOM` are **not** supported here).

## Strict Encoding Rules (UTF-8 Without BOM)
1. **Never write a UTF-8 BOM (`EF BB BF` / `239,187,191`).**
   - In Windows PowerShell 5.1, **never** use `Set-Content -Encoding UTF8` or `Out-File -Encoding UTF8` (both emit a BOM).
   - **Never** use `-Encoding utf8NoBOM` (PowerShell 7 only; throws a `ParameterBindingException` in 5.1).
2. **Always write files using .NET `UTF8Encoding($false)`:**
   ```powershell
   [System.IO.File]::WriteAllText(
     (Join-Path (Get-Location) "<filename>"),
     $content,
     (New-Object System.Text.UTF8Encoding($false))
   )