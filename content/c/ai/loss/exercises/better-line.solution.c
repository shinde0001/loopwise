#include <math.h>
#include <stdio.h>

#define DAYS 4

static const float x[DAYS] = {1.0f, 2.0f, 3.0f, 4.0f};
static const float y[DAYS] = {3.0f, 6.0f, 7.0f, 9.0f};

float loss_of(float weight, float bias) {
    float sum = 0.0f;
    for (int i = 0; i < DAYS; i++) {
        float miss = weight * x[i] + bias - y[i];
        sum += miss * miss;
    }
    return sum / DAYS;
}

int main(void) {
    float w1 = 0.0f, b1 = 0.0f, w2 = 0.0f, b2 = 0.0f;
    if (scanf("%f %f %f %f", &w1, &b1, &w2, &b2) != 4) {
        return 1;
    }
    float first = loss_of(w1, b1);
    float second = loss_of(w2, b2);
    printf("first %.3f\n", first);
    printf("second %.3f\n", second);
    if (fabsf(first - second) < 0.0001f) {
        printf("best: both\n");
    } else if (first < second) {
        printf("best: first\n");
    } else {
        printf("best: second\n");
    }
    return 0;
}
