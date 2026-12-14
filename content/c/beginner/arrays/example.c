#include <stdio.h>

#define MAX_DAYS 31

int main(void) {
    int amounts[MAX_DAYS] = {0};
    int days = 0;
    int total = 0;

    while (days < MAX_DAYS && scanf("%d", &amounts[days]) == 1) {
        total = total + amounts[days];
        days = days + 1;
    }

    if (days == 0) {
        printf("No amounts\n");
        return 0;
    }

    int average = total / days;
    printf("%d days, total %d, average %d\n", days, total, average);

    for (int i = 0; i < days; i++) {
        if (amounts[i] > average) {
            printf("Day %d: %d\n", i + 1, amounts[i]);
        }
    }
    return 0;
}
