#include <math.h>
#include <stdio.h>

#define DAYS 4

static const float x[DAYS] = {1.0f, 2.0f, 3.0f, 4.0f};
static const float y[DAYS] = {3.0f, 6.0f, 7.0f, 9.0f};

float loss_of(float weight, float bias) {
    /* Go through all days here. For now, only the miss of the first day. */
    return weight * x[0] + bias - y[0];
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
    /* Compare the two losses here. Ask for "both" first, with fabsf. */
    printf("best: both\n");
    return 0;
}
