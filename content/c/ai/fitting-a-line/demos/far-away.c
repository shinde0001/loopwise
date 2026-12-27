#include <stdio.h>

int main(void) {
    float weight = 2.0f;
    float bias = 1.0f;
    float x[3] = {4.0f, 10.0f, 100.0f};
    for (int i = 0; i < 3; i++) {
        printf("%5.0f customers: %5.1f boxes\n", x[i] * 100, weight * x[i] + bias);
    }
    return 0;
}
