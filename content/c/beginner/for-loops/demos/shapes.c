#include <stdio.h>

int main(void) {
    for (int i = 10; i >= 1; i = i - 3) {
        printf("%d ", i);
    }
    printf("\n");

    for (int i = 0; i <= 20; i = i + 5) {
        printf("%d ", i);
    }
    printf("\n");
    return 0;
}
