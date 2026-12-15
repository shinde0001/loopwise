#include <stdio.h>

#define FEE(amount) ((amount) * 2 / 100)

int main(void) {
    printf("%d\n", FEE(500));
    printf("%d\n", FEE(1100 - 100));
    printf("%d\n", 1000 / FEE(500));
    return 0;
}
