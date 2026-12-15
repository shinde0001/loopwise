#include <stdio.h>

int main(void) {
    int balance, n;
    scanf("%d %d", &balance, &n);
    int lowest = balance;
    for (int i = 0; i < n; i++) {
        int change;
        scanf("%d", &change);
        balance = balance + change;
        if (balance < lowest) {
            lowest = balance;
        }
    }
    printf("Lowest: %d\n", lowest);
    return 0;
}
