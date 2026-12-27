#include <stdio.h>

int main(void) {
    float x[4] = {1.0f, 2.0f, 3.0f, 4.0f};
    float y[4] = {5.0f, 8.0f, 11.0f, 14.0f};
    float weight = 0.0f;
    float bias = 0.0f;
    for (int i = 0; i < 4; i++) {
        float p = weight * x[i] + bias;
        printf("x %.0f: said %.1f, right %.1f, miss %+.1f\n", x[i], p, y[i], p - y[i]);
    }
    return 0;
}
