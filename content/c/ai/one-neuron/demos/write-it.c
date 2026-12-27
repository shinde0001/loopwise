#include <stdio.h>
#include <math.h>

int main(void) {
    float weight_customers = 1.0f;
    float weight_holiday = 2.0f;
    float bias = -3.5f;
    for (int holiday = 0; holiday <= 1; holiday++) {
        printf("holiday %d:", holiday);
        for (int customers = 0; customers <= 6; customers++) {
            float z = weight_customers * customers + weight_holiday * holiday + bias;
            float p = 1.0f / (1.0f + expf(-z));
            printf(" %.2f%c", p, p > 0.5f ? '*' : ' ');
        }
        printf("\n");
    }
    return 0;
}
