#include <stdio.h>

#define FEE (amount) ((amount) * 2 / 100)

int main(void) {
    printf("%d\n", FEE(500));
    return 0;
}
