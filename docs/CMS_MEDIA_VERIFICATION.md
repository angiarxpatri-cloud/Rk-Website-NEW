# CMS media verification

No MongoDB record was read or written. No production media reference was changed.

The new files live under `/images/ai-generated/`. `publicEvidenceImage` rejects that directory, so these files cannot be saved as product evidence, facility evidence, or a certificate URL through the existing CMS warning. `classifyMediaBytes` marks their hashes as `reserved-generated-campaign`.

The admin media library was not given a new grid, search, or duplicate warning in this pass. The public duplicate script is `scripts/image-duplicate-audit.mjs`. It is not wired into the admin UI.

Status: **PARTIAL**. Existing upload and evidence guards still apply. The library UI was not rebuilt.
