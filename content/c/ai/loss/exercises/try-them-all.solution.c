#include <stdio.h>

float loss_of(float weight, float bias, const float y[4]) {
    float sum = 0.0f;
    for (int i = 0; i < 4; i++) {
        float miss = weight * (i + 1) + bias - y[i];
        sum += miss * miss;
    }
    return sum / 4;
}

int main(void) {
    float y[4];
    for (int i = 0; i < 4; i++) {
        if (scanf("%f", &y[i]) != 1) {
            return 1;
        }
    }
    float best_w = 0.0f;
    float best_b = 0.0f;
    float best = loss_of(best_w, best_b, y);
    for (int w = 0; w <= 10; w++) {
        for (int b = 0; b <= 10; b++) {
            float now = loss_of(w * 0.5f, b * 0.5f, y);
            if (now < best) {
                best = now;
                best_w = w * 0.5f;
                best_b = b * 0.5f;
            }
        }
    }
    printf("weight %.1f bias %.1f loss %.3f\n", best_w, best_b, best);
    return 0;
}
