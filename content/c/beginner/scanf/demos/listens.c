#include <stdio.h>

int main(void) {
    int amount = 0;

    printf("How much do you want?\n");
    scanf("%d", &amount);
    printf("Here you are: %d\n", amount);
    return 0;
}
