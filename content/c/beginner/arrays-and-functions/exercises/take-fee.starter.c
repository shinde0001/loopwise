#include <stdio.h>

// Write the functions sum and take_fee here.

int main(void) {
    int balances[20] = {0};
    int n = 0;
    int fee = 0;
    scanf("%d", &n);
    for (int i = 0; i < n && i < 20; i++) {
        scanf("%d", &balances[i]);
    }
    scanf("%d", &fee);

    // Print the sum, take the fee, and print the new sum.

    return 0;
}
