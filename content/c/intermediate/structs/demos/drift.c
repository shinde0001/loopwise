#include <stdio.h>

int main(void) {
    char names[3][20] = {"Nora", "Ben", "Ada"};
    int balances[3] = {240, 900, 75};
    int pins[3] = {4711, 1234, 9999};

    // Richest customer first. A colleague sorts by balance.
    for (int round = 0; round < 2; round++) {
        for (int i = 0; i < 2 - round; i++) {
            if (balances[i] < balances[i + 1]) {
                int spare = balances[i];
                balances[i] = balances[i + 1];
                balances[i + 1] = spare;
            }
        }
    }
    for (int i = 0; i < 3; i++) {
        printf("%-5s %4d   PIN %d\n", names[i], balances[i], pins[i]);
    }
    return 0;
}
