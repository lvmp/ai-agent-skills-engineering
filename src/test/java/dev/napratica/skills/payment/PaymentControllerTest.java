package dev.napratica.skills.payment;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(PaymentController.class)
@Import(PaymentService.class)
class PaymentControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void shouldReplaySameReceiptWhenIdempotencyKeyRepeats() throws Exception {
        String body = """
            {"orderId":"ord-101","amount":199.90,"currency":"BRL"}
            """;

        mockMvc.perform(post("/api/payments/charge")
                .header("X-Tenant-Id", "tenant-a")
                .header("Idempotency-Key", "idem-001")
                .contentType(MediaType.APPLICATION_JSON)
                .content(body))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.replayed").value(false))
            .andExpect(jsonPath("$.orderId").value("ord-101"));

        mockMvc.perform(post("/api/payments/charge")
                .header("X-Tenant-Id", "tenant-a")
                .header("Idempotency-Key", "idem-001")
                .contentType(MediaType.APPLICATION_JSON)
                .content(body))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.replayed").value(true))
            .andExpect(jsonPath("$.orderId").value("ord-101"));
    }

    @Test
    void shouldRejectChargeWithoutIdempotencyKeyHeader() throws Exception {
        String body = """
            {"orderId":"ord-102","amount":49.90,"currency":"BRL"}
            """;

        mockMvc.perform(post("/api/payments/charge")
                .header("X-Tenant-Id", "tenant-a")
                .contentType(MediaType.APPLICATION_JSON)
                .content(body))
            .andExpect(status().isBadRequest());
    }
}
