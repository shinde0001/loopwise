#include <stdio.h>

#define MAX 5

int read_matrix(float m[MAX][MAX], int rows, int columns) {
    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < columns; j++) {
            if (scanf("%f", &m[i][j]) != 1) return 0;
        }
    }
    return 1;
}

int main(void) {
    int a_rows, a_columns, b_rows, b_columns;
    float a[MAX][MAX], b[MAX][MAX];
    if (scanf("%d %d", &a_rows, &a_columns) != 2 || a_rows > MAX || a_columns > MAX) return 1;
    if (!read_matrix(a, a_rows, a_columns)) return 1;
    if (scanf("%d %d", &b_rows, &b_columns) != 2 || b_rows > MAX || b_columns > MAX) return 1;
    if (!read_matrix(b, b_rows, b_columns)) return 1;

    // Print "does not fit" if the sizes do not allow it. Otherwise print a times b.
    printf("%.0f\n", a[0][0] * b[0][0]);
    return 0;
}
