#include <stdio.h>

int main(void) {
    int hour = 0;
    int amount = 0;
    scanf("%d %d", &hour, &amount);

    // Is it night? From 22 on, and before 6.
    int night = 0;

    if (night) {
        printf("Refused\n");
    } else {
        printf("Paid\n");
    }
    return 0;
}
