#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);

    int highest;
    scanf("%d", &highest);

    for (int i = 2; i <= n; i++) {
        int balance;
        scanf("%d", &balance);
        if (balance > highest) {
            highest = balance;
        }
    }
    printf("Highest: %d\n", highest);

    return 0;
}
