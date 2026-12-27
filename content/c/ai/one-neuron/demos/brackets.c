#include <stdio.h>
#include <math.h>

int main(void) {
    float z = 2.0f;
    printf("wrong: %.3f\n", 1.0f / 1.0f + expf(-z));
    printf("right: %.3f\n", 1.0f / (1.0f + expf(-z)));
    return 0;
}
