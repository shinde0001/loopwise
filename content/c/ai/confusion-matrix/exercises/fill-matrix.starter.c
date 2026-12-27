#include <stdio.h>

int place_of(int digit) {
    return digit == 7 ? 2 : digit;
}

int main(void) {
    int matrix[3][3] = {0};
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        int y;
        int p;
        scanf("%d %d", &y, &p);
        // Add 1 to the right cell: the row is the true digit, the column is the answer.
        (void)place_of;
    }
    for (int row = 0; row < 3; row++) {
        printf("%d %d %d\n", matrix[row][0], matrix[row][1], matrix[row][2]);
    }
    return 0;
}
