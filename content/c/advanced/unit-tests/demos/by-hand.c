#include <stdio.h>

int fee_for(int amount) {
    if (amount < 100) {
        return 2;
    }
    return amount / 20;
}

int main(void) {
    printf("fee_for(50)  = %d\n", fee_for(50));
    printf("fee_for(100) = %d\n", fee_for(100));
    printf("fee_for(101) = %d\n", fee_for(101));
    printf("fee_for(200) = %d\n", fee_for(200));
    return 0;
}
