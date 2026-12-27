#include <stdio.h>

void show(const float *weights) {
    printf("inside the function: %zu bytes\n", sizeof weights);
}

int main(void) {
    float weights[75] = {0};
    printf("in main: %zu bytes\n", sizeof weights);
    show(weights);
    return 0;
}
