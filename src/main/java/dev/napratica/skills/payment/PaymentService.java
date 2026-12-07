package dev.napratica.skills.payment;

import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class PaymentService {

    private final Map<String, PaymentReceipt> idempotencyStore = new ConcurrentHashMap<>();

    public PaymentReceipt charge(String tenantId, String idempotencyKey, PaymentRequest request) {
        String compositeKey = tenantId + ":" + idempotencyKey;
        PaymentReceipt existing = idempotencyStore.get(compositeKey);
        if (existing != null) {
            return new PaymentReceipt(
                existing.paymentId(),
                existing.orderId(),
                existing.idempotencyKey(),
                existing.amount(),
                existing.currency(),
                true,
                existing.processedAt()
            );
        }

        PaymentReceipt created = new PaymentReceipt(
            "pay_" + UUID.randomUUID().toString().substring(0, 8),
            request.orderId(),
            idempotencyKey,
            request.amount(),
            request.currency(),
            false,
            Instant.now()
        );
        idempotencyStore.put(compositeKey, created);
        return created;
    }
}
