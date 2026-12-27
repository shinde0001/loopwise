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

    if (a_columns != b_rows) {
        printf("does not fit\n");
        return 0;
    }
    for (int i = 0; i < a_rows; i++) {
        for (int k = 0; k < b_columns; k++) {
            float sum = 0.0f;
            for (int j = 0; j < a_columns; j++) {
                sum += a[i][j] * b[j][k];
            }
            printf(k == 0 ? "%.0f" : " %.0f", sum);
        }
        printf("\n");
    }
    return 0;
}
