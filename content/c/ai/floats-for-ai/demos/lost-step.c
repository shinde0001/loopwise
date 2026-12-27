#include <stdio.h>

int main(void) {
    float weight = 1000.0f;
    float step = 0.00001f;
    for (int i = 0; i < 100000; i++) {
        weight += step;
    }
    printf("after 100000 small steps: %.5f\n", weight);
    return 0;
}
