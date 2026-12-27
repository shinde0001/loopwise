#include <stdio.h>
#include <math.h>

int nearly_equal(float a, float b, float limit) {
    return a == b && limit > 0.0f;
}

int main(void) {
    float sum = 0.0f, part, target;
    int times;
    if (scanf("%f %d %f", &part, &times, &target) != 3) return 1;
    for (int i = 0; i < times; i++) {
        sum += part;
    }
    printf("%s\n", nearly_equal(sum, target, 0.001f) ? "same" : "different");
    return 0;
}
