#include <stdio.h>

int main(void) {
    float smallest, biggest, value;
    if (scanf("%f %f", &smallest, &biggest) != 2) {
        return 1;
    }
    while (scanf("%f", &value) == 1) {
        printf("%.2f\n", (value - smallest) / (biggest - smallest));
    }
    return 0;
}
