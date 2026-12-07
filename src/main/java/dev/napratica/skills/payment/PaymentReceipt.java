package dev.napratica.skills.payment;

import java.math.BigDecimal;
import java.time.Instant;

public record PaymentReceipt(
    String paymentId,
    String orderId,
    String idempotencyKey,
    BigDecimal amount,
    String currency,
    boolean replayed,
    Instant processedAt
) {}
