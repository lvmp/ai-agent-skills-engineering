# Level 3 Reference — Spring Boot Idempotency Checklist

Load this file ONLY when reviewing complex persistence or retry edge cases:

1. **Composite Uniqueness:** Database unique constraint MUST be `(tenant_id, idempotency_key)` — never `idempotency_key` alone (prevents cross-tenant collision/leakage).
2. **Payload Mismatch:** If the same `(tenant_id, idempotency_key)` is reused with a different `amount` or `orderId`, return HTTP `409 Conflict` (or `422 Unprocessable Entity`).
3. **In-Flight Lock:** Use `INSERT ... ON CONFLICT DO NOTHING` or pessimistic lock so concurrent retries cannot double-charge while the first request is in progress.
4. **Retention Window:** Keep idempotency keys for at least 24h in Redis/PostgreSQL before eviction.
