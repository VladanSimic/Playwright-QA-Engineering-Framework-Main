# Backup and Migration Testing

Included scripts:

```bash
npm run db:backup
npm run db:restore
npm run db:migration:check
```

Automation coverage:

- Core DB tables exist after migration
- Init SQL contains required table definitions
- Backup/restore scripts are available for local environment validation

This is a QA engineering layer, not a replacement for DBA-approved production procedures.
