#include <stdio.h>

#define DEBUG 1

int main(void) {
    int count = 0;
    int amounts[3] = {50, 20, 100};
    for (int i = 0; i < 3; i++) {
#if DEBUG
        printf("withdrawal %d: %d\n", ++count, amounts[i]);
#endif
    }
    printf("Withdrawals: %d\n", count);
    return 0;
}
