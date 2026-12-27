#include <stdio.h>

int main(void) {
    float x[4] = {1.0f, 2.0f, 3.0f, 4.0f};
    float y[4] = {3.0f, 5.0f, 7.0f, 9.0f};
    float weight = 1.5f;
    float bias = 1.0f;
    for (int i = 0; i < 4; i++) {
        float p = weight * x[i] + bias;
        printf("x %.0f: predicted %.1f, right answer %.1f\n", x[i], p, y[i]);
    }
    return 0;
}
