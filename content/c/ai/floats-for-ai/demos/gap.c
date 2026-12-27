#include <stdio.h>
#include <math.h>

int main(void) {
    float values[4] = {1.0f, 1000.0f, 1000000.0f, 16777216.0f};
    for (int i = 0; i < 4; i++) {
        float next = nextafterf(values[i], INFINITY);
        printf("after %10.1f the next float is %.10f higher\n", values[i], next - values[i]);
    }
    return 0;
}
