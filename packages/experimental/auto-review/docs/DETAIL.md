![Auto review chosen in the access mode menu, and an approval request for a call it denied](preview.svg)

## Transport failures

When the reviewer route itself is unreachable (`AggregateError (ETIMEDOUT)`, `TRANSPORT: Connection error`, connect refused, DNS miss), Auto review retries the review twice with backoff and then asks you to allow or deny the pending call. The tool body is not silently skipped. Non-transport reviewer failures (parse, schema, abort) keep the existing deny.

This covers the case where the session model is healthy but the reviewer request times out across Happy Eyeballs IPv6 + IPv4.
