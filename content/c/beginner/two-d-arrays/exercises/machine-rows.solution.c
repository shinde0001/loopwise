#include <stdio.h>

int main(void) {
    int amounts[3][4] = {0};

    for (int row = 0; row < 3; row++) {
        for (int col = 0; col < 4; col++) {
            scanf("%d", &amounts[row][col]);
        }
    }

    for (int row = 0; row < 3; row++) {
        int total = 0;
        for (int col = 0; col < 4; col++) {
            total = total + amounts[row][col];
        }
        printf("Machine %d: %d\n", row + 1, total);
    }
    return 0;
}
