#include <math.h>
#include <stdio.h>
#define DAYS 12

float train_x[DAYS] = {1.03f, 1.41f, 2.12f, 2.42f, 3.06f, 3.68f, 4.01f, 4.36f, 4.93f, 5.23f, 5.71f, 6.12f};
float train_y[DAYS] = {3.3f, 5.1f, 7.6f, 4.7f, 4.6f, 9.0f, 9.5f, 10.0f, 10.5f, 10.5f, 13.7f, 13.3f};
float valid_x[DAYS] = {1.49f, 1.92f, 2.40f, 3.11f, 3.44f, 3.97f, 4.31f, 4.74f, 5.08f, 5.42f, 5.78f, 6.47f};
float valid_y[DAYS] = {5.6f, 3.5f, 6.7f, 6.4f, 8.6f, 9.5f, 8.7f, 9.7f, 11.9f, 11.9f, 11.8f, 15.2f};

float predict(float x, int k) {
    int used[DAYS] = {0};
    float sum = 0.0f;
    for (int round = 0; round < k; round++) {
        int best = -1;
        for (int i = 0; i < DAYS; i++) {
            if (!used[i] && (best < 0 || fabsf(train_x[i] - x) < fabsf(train_x[best] - x))) {
                best = i;
            }
        }
        used[best] = 1;
        sum += train_y[best];
    }
    return sum / k;
}

float loss(const float *x, const float *y, int k) {
    float sum = 0.0f;
    for (int i = 0; i < DAYS; i++) {
        float miss = predict(x[i], k) - y[i];
        sum += miss * miss;
    }
    return sum / DAYS;
}

int main(void) {
    int tries[6] = {12, 8, 5, 3, 2, 1};
    printf(" k  training  validation\n");
    for (int t = 0; t < 6; t++) {
        int k = tries[t];
        printf("%2d %9.2f %11.2f\n", k, loss(train_x, train_y, k), loss(valid_x, valid_y, k));
    }
    return 0;
}
