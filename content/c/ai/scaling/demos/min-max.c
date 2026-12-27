#include <stdio.h>

int main(void) {
    float values[4] = {28.0f, 32.0f, 30.0f, 29.0f};
    float smallest = values[0], biggest = values[0];
    for (int i = 1; i < 4; i++) {
        if (values[i] < smallest) {
            smallest = values[i];
        }
        if (values[i] > biggest) {
            biggest = values[i];
        }
    }
    for (int i = 0; i < 4; i++) {
        float scaled = (values[i] - smallest) / (biggest - smallest);
        printf("%.0f -> %.2f\n", values[i], scaled);
    }
    return 0;
}
