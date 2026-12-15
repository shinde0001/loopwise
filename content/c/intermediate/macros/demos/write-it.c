#include <stdio.h>

#define FEE(amount) ((amount) * 2 / 100)
#define LIMIT 400

int main(void) {
    int amount = 1250;
    printf("Fee: %d\n", FEE(amount));
    printf("Fee above the limit: %d\n", FEE(amount - LIMIT));
    return 0;
}
