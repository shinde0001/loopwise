#include <math.h>
#include <stdio.h>

/* Takes 20 steps and gives back the loss after them. This part is ready. */
float train(float rate) {
    float x[4] = {1.0f, 2.0f, 3.0f, 4.0f};
    float y[4] = {3.0f, 5.0f, 7.0f, 9.0f};
    float weight = 0.0f;
    float bias = 0.0f;
    float loss = 0.0f;
    for (int step = 0; step <= 20; step++) {
        float weight_slope = 0.0f;
        float bias_slope = 0.0f;
        loss = 0.0f;
        for (int i = 0; i < 4; i++) {
            float miss = weight * x[i] + bias - y[i];
            weight_slope += 2 * miss * x[i] / 4;
            bias_slope += 2 * miss / 4;
            loss += miss * miss / 4;
        }
        weight -= rate * weight_slope;
        bias -= rate * bias_slope;
    }
    return loss;
}

int main(void) {
    float rate = 0.0f;
    if (scanf("%f", &rate) != 1) {
        return 1;
    }
    float loss = train(rate);
    /* Judge the loss here. */
    if (loss > 1.0f) {
        printf("too small\n");
    } else {
        printf("good\n");
    }
    return 0;
}
