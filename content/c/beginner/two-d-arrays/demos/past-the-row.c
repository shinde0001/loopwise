#include <stdio.h>

int main(void) {
    int t[2][3] = {
        {1, 2, 3},
        {4, 5, 6}
    };

    printf("%d\n", t[0][3]);
    printf("The last line\n");
    return 0;
}
