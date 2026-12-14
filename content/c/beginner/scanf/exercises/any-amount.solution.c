#include <stdio.h>

int main(void) {
    int amount = 0;

    printf("How much do you want?\n");
    scanf("%d", &amount);
    printf("You get %d\n", amount);
    return 0;
}
