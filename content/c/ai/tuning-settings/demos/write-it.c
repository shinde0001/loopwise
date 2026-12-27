#include <stdio.h>

static const float train_x[] = {1, 2, 3, 4}, train_y[] = {3.4f, 4.7f, 7.3f, 8.8f};
static const float check_x[] = {1.5f, 3.5f}, check_y[] = {4.1f, 7.9f};

int main(void) {
    const float rate = 0.05f;
    const int epochs = 50;
    float weight = 0, bias = 0;

    for (int e = 0; e < epochs; e++) {
        float slope_w = 0, slope_b = 0;
        for (int i = 0; i < 4; i++) {
            float error = weight * train_x[i] + bias - train_y[i];
            slope_w += 2 * error * train_x[i] / 4;
            slope_b += 2 * error / 4;
        }
        weight -= rate * slope_w;
        bias -= rate * slope_b;
    }

    float sum = 0;
    for (int i = 0; i < 2; i++) {
        float error = weight * check_x[i] + bias - check_y[i];
        sum += error * error;
    }
    printf("rate %.3f, %d epochs: p = %.2f * x + %.2f\n", rate, epochs, weight, bias);
    printf("validation loss %.3f\n", sum / 2);
    return 0;
}
