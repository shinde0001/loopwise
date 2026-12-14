#include <stdio.h>

int main(void) {
    int amount = 0;
    char branch = '?';

    scanf("%d", &amount);
    scanf(" %c", &branch);
    printf("%d at branch %c\n", amount, branch);
    return 0;
}
