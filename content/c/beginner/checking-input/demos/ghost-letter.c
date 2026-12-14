#include <stdio.h>

int main(void) {
    int amount = 0;
    char branch = '?';

    scanf("%d", &amount);
    scanf("%c", &branch);
    printf("Amount: %d\n", amount);
    printf("The letter has number %d\n", branch);
    return 0;
}
