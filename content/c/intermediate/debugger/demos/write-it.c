#include <stdio.h>

int fee_for(int amount) {
    int fee = amount / 100;
    if (amount >= 500) {
        fee = fee + 5;
    }
    return fee;
}

int day_total(const int *amounts, int n) {
    int total = 0;
    for (int i = 0; i < n; i++) {
        total = total + fee_for(amounts[i]);
    }
    return total;
}

int main(void) {
    int friday[4] = {200, 500, 90, 300};
    int total = day_total(friday, 4);
    printf("Fees: %d\n", total);
    return 0;
}
