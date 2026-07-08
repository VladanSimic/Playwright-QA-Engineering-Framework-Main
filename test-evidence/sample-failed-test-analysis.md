# Sample Failed Test Analysis

## Failed test

`tests/integration/api-ui-db.article.spec.ts`

## Failure

UI did not display the article that was created through the API.

## First signal

Playwright assertion timeout:

```text
Expected article title to be visible in global feed.
```

## Investigation steps

1. Opened Playwright trace.
2. Confirmed API `POST /articles` returned success.
3. Checked network tab in trace.
4. Saw `GET /articles` returned cached feed without the newly created article.
5. Queried database and confirmed the article existed.

## Root cause hypothesis

Feed API caching or missing cache invalidation after article creation.

## Impact

New content can exist in backend but not appear in UI feed. This breaks user trust and article discovery.

## Recommended next step

Add cache invalidation on article creation or change feed query caching strategy.

## Regression guard

Keep API → UI → DB integration test as a release-blocking check.
