#include <stdio.h>

int main(void) {
    int balances[50];
    int customers = 51;

    for (int i = 0; i < customers; i++) {
        balances[i] = 100;
    }
    printf("Stored %d, the last one is %d\n", customers, balances[customers - 1]);
    return 0;
}
