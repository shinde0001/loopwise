#include <stdio.h>

#define DAYS 4

static const float x[DAYS] = {1.0f, 2.0f, 3.0f, 4.0f};
static const float y[DAYS] = {3.0f, 5.0f, 7.0f, 9.0f};

float predict(float weight, float bias, float input) {
    return weight * input + bias;
}

void show_misses(float weight, float bias) {
    printf("weight %.1f bias %.1f | misses", weight, bias);
    for (int i = 0; i < DAYS; i++) {
        float miss = predict(weight, bias, x[i]) - y[i];
        printf(" %+.1f", miss);
    }
    printf("\n");
}

int main(void) {
    show_misses(0.0f, 0.0f);
    show_misses(1.0f, 0.0f);
    show_misses(2.0f, 0.0f);
    show_misses(2.0f, 1.0f);
    return 0;
}
