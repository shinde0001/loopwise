#include <stdio.h>

int main(void) {
    int amounts[3][4] = {
        {120, 40, 300, 0},
        {75, 60, 10, 90},
        {20, 5, 50, 80}
    };

    printf("Row 1, column 2: %d\n", amounts[1][2]);
    return 0;
}
