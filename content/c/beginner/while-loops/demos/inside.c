#include <stdio.h>

int main(void) {
    int left = 2;

    while (left > 0) {
        printf("One note\n");
        left = left - 1;
    }

    printf("Please take your cash\n");
    return 0;
}
