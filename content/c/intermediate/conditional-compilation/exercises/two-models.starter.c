#include <stdio.h>

#define MODEL 2

#define NOTE 50

int main(void) {
    int amount = 0;
    scanf("%d", &amount);
    printf("Notes of %d: %d\n", NOTE, amount / NOTE);
    printf("Left over: %d\n", amount % NOTE);
    return 0;
}
