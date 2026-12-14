#include <stdio.h>

int main(void) {
    int box = 40;
    int customers = 0;

    box -= 5;
    customers++;
    box -= 3;
    customers++;
    box += 100;
    printf("Notes: %d\n", box);
    printf("Customers: %d\n", customers);
    return 0;
}
