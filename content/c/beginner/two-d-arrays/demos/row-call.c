#include <stdio.h>

int sum(const int a[], int n) {
    int total = 0;
    for (int i = 0; i < n; i++) {
        total = total + a[i];
    }
    return total;
}

int main(void) {
    int amounts[3][4] = {
        {120, 40, 300, 0},
        {75, 60, 10, 90},
        {20, 5, 50, 80}
    };

    for (int row = 0; row < 3; row++) {
        printf("Row %d: %d\n", row, sum(amounts[row], 4));
    }
    return 0;
}
