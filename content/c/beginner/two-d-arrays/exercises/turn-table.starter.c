#include <stdio.h>

#define COLS 3

void print_turned(int t[][COLS], int rows) {
    // This prints the table as it is. Turn it.
    for (int row = 0; row < rows; row++) {
        for (int col = 0; col < COLS; col++) {
            printf("%d ", t[row][col]);
        }
        printf("\n");
    }
}

int main(void) {
    int table[10][COLS] = {0};
    int rows = 0;
    scanf("%d", &rows);
    for (int row = 0; row < rows && row < 10; row++) {
        for (int col = 0; col < COLS; col++) {
            scanf("%d", &table[row][col]);
        }
    }

    print_turned(table, rows);
    return 0;
}
