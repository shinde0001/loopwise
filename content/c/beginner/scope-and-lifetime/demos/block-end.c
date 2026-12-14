#include <stdio.h>

int main(void) {
    for (int i = 1; i <= 3; i++) {
        int square = i * i;
        printf("%d\n", square);
    }
    printf("Last: %d\n", square);
    return 0;
}
