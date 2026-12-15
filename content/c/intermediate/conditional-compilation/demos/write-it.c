#include <stdio.h>

#define DEBUG 1
#define NOTE 50

int main(void) {
    int amount = 230;
#if DEBUG
    printf("[line %d] amount = %d\n", __LINE__, amount);
#endif
    printf("%d notes of %d, %d left over\n", amount / NOTE, NOTE, amount % NOTE);
    return 0;
}
