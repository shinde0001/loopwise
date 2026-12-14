#include <stdio.h>

#define MAX_DAYS 31

int main(void) {
    int amounts[MAX_DAYS] = {0};
    int days = 0;
    scanf("%d", &days);

    for (int i = 0; i < days && i < MAX_DAYS; i++) {
        scanf("%d", &amounts[i]);
    }

    int top = 0;
    int low = 0;
    for (int i = 1; i < days && i < MAX_DAYS; i++) {
        if (amounts[i] > amounts[top]) {
            top = i;
        }
        if (amounts[i] < amounts[low]) {
            low = i;
        }
    }

    printf("Largest: %d on day %d\n", amounts[top], top + 1);
    printf("Smallest: %d on day %d\n", amounts[low], low + 1);
    return 0;
}
