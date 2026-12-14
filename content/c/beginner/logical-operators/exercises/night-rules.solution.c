#include <stdio.h>

int main(void) {
    int hour = 0;
    int amount = 0;
    scanf("%d %d", &hour, &amount);

    int night = hour >= 22 || hour < 6;

    if (amount > 500 || (night && amount > 200)) {
        printf("Refused\n");
    } else {
        printf("Paid\n");
    }
    return 0;
}
