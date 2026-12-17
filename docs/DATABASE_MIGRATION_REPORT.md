# Database migration

Status: **NOT IMPLEMENTED** as a new migration.

No collection was created. Homepage visual fields are optional strings on the existing homepage document. Old records remain valid because empty values resolve to curtain, brand, auto, and visible sections.

Indexes already exist for content, media, enquiries, sessions, and audit. None were created or dropped. No production database was contacted. No dry-run migration was executed.
