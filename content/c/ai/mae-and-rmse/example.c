#include <math.h>
#include <stdio.h>
#define DAYS 5

float predict(float x) {
    return 2.0f * x + 1.0f;
}

float mae(const float *x, const float *y, int n) {
    float sum = 0.0f;
    for (int i = 0; i < n; i++) {
        sum += fabsf(predict(x[i]) - y[i]);
    }
    return sum / n;
}

float rmse(const float *x, const float *y, int n) {
    float sum = 0.0f;
    for (int i = 0; i < n; i++) {
        float miss = predict(x[i]) - y[i];
        sum += miss * miss;
    }
    return sqrtf(sum / n);
}

int main(void) {
    float x[DAYS] = {1, 2, 3, 4, 5};
    float y[DAYS] = {3, 6, 7, 9, 15};
    printf("first four days: MAE %.2f, RMSE %.2f\n", mae(x, y, 4), rmse(x, y, 4));
    printf("all five days:   MAE %.2f, RMSE %.2f\n", mae(x, y, 5), rmse(x, y, 5));
    return 0;
}
