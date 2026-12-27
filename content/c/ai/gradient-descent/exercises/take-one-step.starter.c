#include <stdio.h>

int main(void) {
    float x[4] = {1.0f, 2.0f, 3.0f, 4.0f};
    float y[4] = {3.0f, 5.0f, 7.0f, 9.0f};
    float weight = 0.0f, bias = 0.0f, rate = 0.0f;
    if (scanf("%f %f %f", &weight, &bias, &rate) != 3) {
        return 1;
    }
    float weight_slope = 0.0f;
    float bias_slope = 0.0f;
    for (int i = 0; i < 4; i++) {
        float miss = weight * x[i] + bias - y[i];
        bias_slope += miss; /* Not complete yet. And what about the weight? */
    }
    /* Divide the slopes here, then move both knobs with the rate. */
    printf("slopes %.3f %.3f\n", weight_slope, bias_slope);
    printf("now %.3f %.3f\n", weight, bias);
    return 0;
}
