#include <stdio.h>

int sum(const int a[], int n) {
    int total = 0;
    for (int i = 0; i < n; i++) {
        total = total + a[i];
    }
    return total;
}

void take_fee(int a[], int n, int fee) {
    for (int i = 0; i < n; i++) {
        if (a[i] < fee) {
            a[i] = 0;
        } else {
            a[i] = a[i] - fee;
        }
    }
}

int main(void) {
    int balances[20] = {0};
    int n = 0;
    int fee = 0;
    scanf("%d", &n);
    for (int i = 0; i < n && i < 20; i++) {
        scanf("%d", &balances[i]);
    }
    scanf("%d", &fee);

    printf("Before: %d\n", sum(balances, n));
    take_fee(balances, n, fee);
    printf("After: %d\n", sum(balances, n));
    return 0;
}
