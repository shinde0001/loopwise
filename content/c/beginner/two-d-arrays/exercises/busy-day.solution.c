#include <stdio.h>

#define MAX_MACHINES 10
#define DAYS 7

int main(void) {
    int amounts[MAX_MACHINES][DAYS] = {0};
    int machines = 0;
    scanf("%d", &machines);

    for (int row = 0; row < machines && row < MAX_MACHINES; row++) {
        for (int col = 0; col < DAYS; col++) {
            scanf("%d", &amounts[row][col]);
        }
    }

    int best = 0;
    int best_day = 0;
    for (int col = 0; col < DAYS; col++) {
        int total = 0;
        for (int row = 0; row < machines && row < MAX_MACHINES; row++) {
            total = total + amounts[row][col];
        }
        if (col == 0 || total > best) {
            best = total;
            best_day = col;
        }
    }

    printf("Day %d: %d\n", best_day + 1, best);
    return 0;
}
