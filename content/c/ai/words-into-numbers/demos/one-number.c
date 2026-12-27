#include <stdio.h>
#include <math.h>

int main(void) {
    /* The code: station 1, village 2, airport 3. */
    const float x[3] = {1.0f, 2.0f, 3.0f};
    const float y[3] = {5.0f, 2.0f, 6.0f};
    float best_weight = 0.0f, best_bias = 0.0f, best_error = 1000.0f;

    /* Try every weight from -10 to 10 and every bias from -20 to 20. */
    for (float weight = -10.0f; weight <= 10.0f; weight += 0.25f) {
        for (float bias = -20.0f; bias <= 20.0f; bias += 0.25f) {
            float worst = 0.0f;
            for (int i = 0; i < 3; i++) {
                float error = fabsf(weight * x[i] + bias - y[i]);
                worst = error > worst ? error : worst;
            }
            if (worst < best_error) {
                best_error = worst;
                best_weight = weight;
                best_bias = bias;
            }
        }
    }
    printf("best weight %.2f, best bias %.2f\n", best_weight, best_bias);
    for (int i = 0; i < 3; i++) {
        printf("needs %.0f, predicted %.2f\n", y[i], best_weight * x[i] + best_bias);
    }
    return 0;
}
