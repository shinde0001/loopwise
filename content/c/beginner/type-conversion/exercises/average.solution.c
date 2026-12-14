#include <stdio.h>

int main(void) {
    int notes = 11;
    int customers = 4;
    double average = (double)notes / customers;

    printf("Average: %.2f notes\n", average);
    return 0;
}
