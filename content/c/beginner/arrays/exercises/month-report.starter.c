#include <stdio.h>

#define MAX_DAYS 31

int main(void) {
    int amounts[MAX_DAYS] = {0};
    int days = 0;
    scanf("%d", &days);

    // Read the amounts. Then find the largest and the smallest one.

    printf("Largest: %d on day %d\n", amounts[0], 1);
    return 0;
}
