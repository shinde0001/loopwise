// file: fees.c
int fee_for(int amount) {
    return amount < 1000 ? 25 : amount / 40;
}
// file: main.c
#include <stdio.h>
#include "fees.c"

int main(void) {
    printf("Fee: %d cents\n", fee_for(2000));
    return 0;
}
