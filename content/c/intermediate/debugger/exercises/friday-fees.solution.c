#include <stdio.h>

int main(void) {
    int n;
    int total = 0;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        int amount;
        scanf("%d", &amount);
        int fee = amount / 100;
        if (amount >= 500) {
            fee = fee + 5;
        }
        total = total + fee;
    }
    printf("Fees: %d\n", total);
    return 0;
}
