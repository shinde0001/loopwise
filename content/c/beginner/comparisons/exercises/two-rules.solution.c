#include <stdio.h>

int main(void) {
    int amount = 0;
    scanf("%d", &amount);

    int full_twenties = amount % 20 == 0;
    int within_limit = amount <= 500;

    printf("Full twenties: %d\n", full_twenties);
    printf("Within the limit: %d\n", within_limit);
    return 0;
}
