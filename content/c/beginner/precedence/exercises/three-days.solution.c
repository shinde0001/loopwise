#include <stdio.h>

int main(void) {
    int monday = 90;
    int tuesday = 60;
    int wednesday = 30;
    double average = (monday + tuesday + wednesday) / 3.0;

    printf("Average: %.2f\n", average);
    return 0;
}
