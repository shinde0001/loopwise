#include <stdio.h>

int main(void) {
    int y[4] = {1, 1, 1, 7};
    int p[4] = {7, 7, 1, 7};
    int rows_true[2][2] = {0};
    int rows_answer[2][2] = {0};
    for (int i = 0; i < 4; i++) {
        int t = y[i] == 7;
        int a = p[i] == 7;
        rows_true[t][a]++;
        rows_answer[a][t]++;
    }
    printf("rows = true digit:  %d %d / %d %d\n", rows_true[0][0], rows_true[0][1], rows_true[1][0], rows_true[1][1]);
    printf("rows = the answer:  %d %d / %d %d\n", rows_answer[0][0], rows_answer[0][1], rows_answer[1][0], rows_answer[1][1]);
    return 0;
}
