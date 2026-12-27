#include <stdio.h>
#include <stdbool.h>
#include <math.h>

struct model { float mean, spread, weight, bias; };

float predict(const struct model *m, float customers) {
    return m->weight * (customers - m->mean) / m->spread + m->bias;
}

/* The answers for two inputs were written down right after the training. */
bool self_test(const struct model *m) {
    return fabsf(predict(m, 100) - 3) < 0.01f && fabsf(predict(m, 400) - 9) < 0.01f;
}

int main(void) {
    struct model good = {250, 100, 2, 6};
    struct model swapped = {250, 100, 6, 2};
    printf("good file:    %s\n", self_test(&good) ? "start" : "do not start");
    printf("swapped file: %s\n", self_test(&swapped) ? "start" : "do not start");
    return 0;
}
