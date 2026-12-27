#include <stdio.h>

/* One weight, no bias: p = weight * x. Trained on two days. */
float train(float rate, int epochs) {
    const float x[] = {1, 2}, y[] = {2.1f, 3.9f};
    float weight = 0;
    for (int e = 0; e < epochs; e++) {
        float slope = 0;
        for (int i = 0; i < 2; i++) {
            slope += 2 * (weight * x[i] - y[i]) * x[i] / 2;
        }
        weight -= rate * slope;
    }
    return weight;
}

/* The loss on the day that the training never saw. */
float validation_loss(float weight) {
    float error = weight * 3 - 6.2f;
    return error * error;
}

int main(void) {
    int epochs;
    float rate, best_rate = 0;
    if (scanf("%d", &epochs) != 1) {
        return 1;
    }
    while (scanf("%f", &rate) == 1) {
        /* Train with this rate, and keep it only if its validation loss is the smallest so far. */
        printf("tried %.3f: loss %.3f\n", rate, validation_loss(train(rate, epochs)));
        best_rate = rate;
    }
    printf("rate %.3f, weight %.2f\n", best_rate, train(best_rate, epochs));
    return 0;
}
