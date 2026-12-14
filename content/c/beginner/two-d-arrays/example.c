#include <stdio.h>

#define ROWS 3
#define COLS 4

void print_rows(const int t[][COLS], int rows) {
    for (int row = 0; row < rows; row++) {
        int total = 0;
        for (int col = 0; col < COLS; col++) {
            printf("%3d ", t[row][col]);
            total = total + t[row][col];
        }
        printf("| %d\n", total);
    }
}

int column_sum(const int t[][COLS], int rows, int col) {
    int total = 0;
    for (int row = 0; row < rows; row++) {
        total = total + t[row][col];
    }
    return total;
}

int main(void) {
    const int amounts[ROWS][COLS] = {
        {120, 40, 300, 0},
        {75, 60, 10, 90},
        {20, 5, 50, 80}
    };

    print_rows(amounts, ROWS);
    printf("---\n");
    for (int col = 0; col < COLS; col++) {
        printf("%3d ", column_sum(amounts, ROWS, col));
    }
    printf("\n");
    return 0;
}
