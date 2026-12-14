#include <stdio.h>

int corner(const int t[][], int rows) {
    return t[rows - 1][0];
}

int main(void) {
    int t[2][3] = {{1, 2, 3}, {4, 5, 6}};

    printf("%d\n", corner(t, 2));
    return 0;
}
