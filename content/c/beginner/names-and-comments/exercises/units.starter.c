#include <stdio.h>

int main(void) {
    int price = 19;   // in whole coins
    int fee = 50;     // in cents

    int total = price + fee;
    printf("Total: %d cents\n", total);
    return 0;
}
