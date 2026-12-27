#include <stdio.h>
#include <math.h>

int main(void) {
    float z = -4.0f;
    float p = 1.0f / (1.0f + expf(-z));
    printf("p = %.3f\n", p);
    printf("p > 0:    %s\n", p > 0.0f ? "yes" : "no");
    printf("p > 0.5:  %s\n", p > 0.5f ? "yes" : "no");
    return 0;
}
