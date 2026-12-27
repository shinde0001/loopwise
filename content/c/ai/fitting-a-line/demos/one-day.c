#include <stdio.h>

int main(void) {
    float x[4] = {1.0f, 2.0f, 3.0f, 4.0f};
    float y[4] = {3.0f, 5.0f, 7.0f, 9.0f};
    float weight = 0.0f;
    float bias = 7.0f;
    for (int i = 0; i < 4; i++) {
        printf("x %.0f: miss %+.1f\n", x[i], weight * x[i] + bias - y[i]);
    }
    return 0;
}
