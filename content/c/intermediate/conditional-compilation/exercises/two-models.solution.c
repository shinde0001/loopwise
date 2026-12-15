#include <stdio.h>

#define MODEL 2

#if MODEL == 1
#define NOTE 50
#elif MODEL == 2
#define NOTE 20
#else
#error "MODEL must be 1 or 2"
#endif

int main(void) {
    int amount = 0;
    scanf("%d", &amount);
    printf("Notes of %d: %d\n", NOTE, amount / NOTE);
    printf("Left over: %d\n", amount % NOTE);
    return 0;
}
