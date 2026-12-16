#include <stdio.h>

int main(void) {
    int i;
    scanf("%d", &i);
    if (i == 0) {
        printf("Parent: none, left: %d, right: %d\n", 2 * i + 1, 2 * i + 2);
    } else {
        printf("Parent: %d, left: %d, right: %d\n", (i - 1) / 2, 2 * i + 1, 2 * i + 2);
    }
    return 0;
}
