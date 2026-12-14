#include <stdio.h>

int main(void) {
    int balance = 0;
    int goal = 0;
    scanf("%d %d", &balance, &goal);

    int years = 0;
    while (balance < goal) {
        balance = balance + balance * 5 / 100;
        years = years + 1;
    }

    printf("Years: %d\n", years);
    printf("Balance: %d\n", balance);
    return 0;
}
