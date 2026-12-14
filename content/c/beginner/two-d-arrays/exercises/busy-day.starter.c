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

    // Add up every column, and find the largest sum.

    return 0;
}
