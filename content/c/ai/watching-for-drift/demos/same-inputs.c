#include <stdio.h>
#include <math.h>

float predict(float x) { return 2 * x + 1; }

void report(const char *name, const float *x, const float *y, int n) {
    float inputs = 0, wrong = 0;
    for (int i = 0; i < n; i++) {
        inputs += x[i] / n;
        wrong += fabsf(predict(x[i]) - y[i]) / n;
    }
    printf("%s mean input %.1f, mean mistake %.1f boxes\n", name, inputs, wrong);
}

int main(void) {
    const float x[] = {1, 2, 3, 4};
    const float then[] = {3, 5, 7, 9};
    const float now[] = {2, 3, 4, 5};
    report("spring:", x, then, 4);
    report("autumn:", x, now, 4);
    return 0;
}
