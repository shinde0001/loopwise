#include <stdio.h>

int main(void) {
    int amount = 0;
    char branch = '?';
    int got_amount = 0;
    int got_branch = 0;

    printf("Amount and branch?\n");
    got_amount = scanf("%d", &amount);
    got_branch = scanf(" %c", &branch);
    printf("Amount: %d (values read: %d)\n", amount, got_amount);
    printf("Branch: %c (values read: %d)\n", branch, got_branch);
    return 0;
}
