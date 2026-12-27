#include <stdio.h>

int main(void) {
    float flat[6] = {0.5f, -1.0f, 2.0f, -0.5f, 1.5f, 1.0f};
    int outputs = 2, inputs = 3;
    int i = 1, j = 0;
    printf("wrong: %.1f\n", flat[i * outputs + j]);
    printf("right: %.1f\n", flat[i * inputs + j]);
    return 0;
}
