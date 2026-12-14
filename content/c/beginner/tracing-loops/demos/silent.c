#include <stdio.h>

int main(void) {
    int left = 3;

    printf("Paying\n");
    while (left > 0);
    {
        printf("One note\n");
        left = left - 1;
    }
    return 0;
}
