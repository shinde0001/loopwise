#include <stdio.h>

int main(void) {
    double difference = 0.1 + 0.2 - 0.3;

    printf("Equal:        %d\n", 0.1 + 0.2 == 0.3);
    printf("Close enough: %d\n", difference > -0.001 && difference < 0.001);
    return 0;
}
