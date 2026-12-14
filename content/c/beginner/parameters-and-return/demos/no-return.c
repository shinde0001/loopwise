#include <stdio.h>

int fee_for(int amount) {
    if (amount >= 100) {
        return 3;
    }
}

int main(void) {
    printf("%d\n", fee_for(200));
    printf("%d\n", fee_for(50));
    return 0;
}
