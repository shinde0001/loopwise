#include <stdio.h>
#define DAYS 12
#define INPUTS 10

static unsigned seed = 1;

float random_weight(void) {
    seed = seed * 1103515245u + 12345u;
    return ((seed >> 16) & 0x7fff) / 32768.0f - 0.5f;
}

void make_days(float x[DAYS][INPUTS], float *y) {
    for (int i = 0; i < DAYS; i++) {
        for (int j = 0; j < INPUTS; j++) {
            x[i][j] = 2.0f * random_weight();
        }
        y[i] = 2.0f * x[i][0] + 1.0f + 2.0f * random_weight();
    }
}

float predict(const float *x, const float *weights, float bias) {
    float z = bias;
    for (int j = 0; j < INPUTS; j++) {
        z += weights[j] * x[j];
    }
    return z;
}

float loss(float x[DAYS][INPUTS], const float *y, const float *weights, float bias) {
    float sum = 0.0f;
    for (int i = 0; i < DAYS; i++) {
        float miss = predict(x[i], weights, bias) - y[i];
        sum += miss * miss;
    }
    return sum / DAYS;
}

int main(void) {
    float train_x[DAYS][INPUTS], train_y[DAYS], valid_x[DAYS][INPUTS], valid_y[DAYS];
    float weights[INPUTS] = {0};
    float bias = 0.0f;
    make_days(train_x, train_y);
    make_days(valid_x, valid_y);
    for (int epoch = 0; epoch <= 3000; epoch++) {
        if (epoch == 0 || epoch == 10 || epoch == 30 || epoch == 100 || epoch == 300 || epoch == 1000 || epoch == 3000) {
            printf("epoch %4d: training %.3f, validation %.3f\n", epoch, loss(train_x, train_y, weights, bias), loss(valid_x, valid_y, weights, bias));
        }
        for (int i = 0; i < DAYS; i++) {
            float miss = predict(train_x[i], weights, bias) - train_y[i];
            for (int j = 0; j < INPUTS; j++) {
                weights[j] -= 0.05f * miss * train_x[i][j];
            }
            bias -= 0.05f * miss;
        }
    }
    return 0;
}
