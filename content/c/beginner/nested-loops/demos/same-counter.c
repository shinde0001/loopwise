#include <stdio.h>

int main(void) {
    int i;

    for (i = 1; i <= 3; i++) {
        for (i = 1; i <= 4; i++) {
            printf("%d ", i);
        }
        printf("\n");
    }
    return 0;
}
