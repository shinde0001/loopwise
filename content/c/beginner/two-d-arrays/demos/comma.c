#include <stdio.h>

int main(void) {
    int t[3][3] = {
        {1, 2, 3},
        {4, 5, 6},
        {7, 8, 9}
    };

    printf("%d\n", t[1, 2]);
    return 0;
}
