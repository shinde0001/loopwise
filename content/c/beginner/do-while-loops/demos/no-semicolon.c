#include <stdio.h>

int main(void) {
    int left = 3;

    do {
        printf("One note\n");
        left = left - 1;
    } while (left > 0)

    printf("Please take your cash\n");
    return 0;
}
