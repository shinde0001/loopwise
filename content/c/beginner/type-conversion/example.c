#include <stdio.h>

int main(void) {
    int notes = 7;
    int customers = 2;
    int cents = 1999;
    double average = (double)notes / customers;
    double price = cents / 100.0;

    printf("Average: %.2f\n", average);
    printf("Price: %.2f\n", price);
    printf("Cut: %d\n", (int)price);
    printf("Rounded: %d\n", (int)(price + 0.5));
    return 0;
}
