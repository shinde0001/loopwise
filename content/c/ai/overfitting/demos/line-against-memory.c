#include <math.h>
#include <stdio.h>
#define DAYS 12

float train_x[DAYS] = {1.03f, 1.41f, 2.12f, 2.42f, 3.06f, 3.68f, 4.01f, 4.36f, 4.93f, 5.23f, 5.71f, 6.12f};
float train_y[DAYS] = {3.3f, 5.1f, 7.6f, 4.7f, 4.6f, 9.0f, 9.5f, 10.0f, 10.5f, 10.5f, 13.7f, 13.3f};
float valid_x[DAYS] = {1.49f, 1.92f, 2.40f, 3.11f, 3.44f, 3.97f, 4.31f, 4.74f, 5.08f, 5.42f, 5.78f, 6.47f};
float valid_y[DAYS] = {5.6f, 3.5f, 6.7f, 6.4f, 8.6f, 9.5f, 8.7f, 9.7f, 11.9f, 11.9f, 11.8f, 15.2f};

int main(void) {
    float weight = 0.0f;
    float bias = 0.0f;
    for (int epoch = 0; epoch < 5000; epoch++) {
        float weight_slope = 0.0f;
        float bias_slope = 0.0f;
        for (int i = 0; i < DAYS; i++) {
            float miss = weight * train_x[i] + bias - train_y[i];
            weight_slope += 2.0f * miss * train_x[i] / DAYS;
            bias_slope += 2.0f * miss / DAYS;
        }
        weight -= 0.02f * weight_slope;
        bias -= 0.02f * bias_slope;
    }
    float train_loss = 0.0f;
    float valid_loss = 0.0f;
    for (int i = 0; i < DAYS; i++) {
        float train_miss = weight * train_x[i] + bias - train_y[i];
        float valid_miss = weight * valid_x[i] + bias - valid_y[i];
        train_loss += train_miss * train_miss / DAYS;
        valid_loss += valid_miss * valid_miss / DAYS;
    }
    printf("p = %.2f * x + %.2f\n", weight, bias);
    printf("training %.2f, validation %.2f\n", train_loss, valid_loss);
    return 0;
}
