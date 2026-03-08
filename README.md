# rehoard

Lean Bun CLI that pulls favorite (liked) articles from Readeck and writes markdown files to `knowledge/articles`.

## What it does

- Reads config from `rehoard.config.json`
- Authenticates with `Authorization: Bearer <token>`
- Lists favorite bookmarks from `/api/bookmarks?f=favorites` (fallback to `is_marked=true` for compatibility)
- Fetches full data from `/api/bookmarks/sync` using `with_markdown` and `with_json`
- Saves markdown files as `<bookmark-id>.md` into `knowledge/articles`
- Rewrites frontmatter to: `title`, `type`, `date_added`, `source`, `author`, `tags`, `via` (always `rehoard`)

## Config

Create `rehoard.config.json` from `rehoard.config.example.json`:

```json
{
  "readeck": {
    "baseUrl": "https://readeck.example.com",
    "apiKey": "your-token",
    "outputDir": "knowledge/articles",
    "pageSize": 100,
    "chunkSize": 50
  }
}
```

## Run

```bash
rehoard --config ./rehoard.config.json
```

## PM2 (cron_restart)

Use the bundled `pm2.rehoard.config.cjs`:

```bash
pm2 start pm2.rehoard.config.cjs
```

`--pm2-hold` keeps the process alive so PM2 `cron_restart` can restart it on schedule.
