#include <stdio.h>

void show_rows(int (*row)[3], int rows) {
    for (int r = 0; r < rows; r++) {
        printf("%d %d %d\n", row[r][0], row[r][1], row[r][2]);
    }
}

int main(void) {
    int machines[2][3] = {{1, 2, 3}, {4, 5, 6}};

    show_rows(machines, 2);
    printf("%zu\n", sizeof machines[0]);
    return 0;
}
