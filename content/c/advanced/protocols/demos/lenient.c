#include <stdio.h>

int main(void) {
    int amount = -1;
    int a = sscanf("DEBIT 30abc", "DEBIT %d", &amount);
    printf("DEBIT 30abc: result %d, amount %d\n", a, amount);
    amount = -1;
    int b = sscanf("DEBIT abc", "DEBIT %d", &amount);
    printf("DEBIT abc: result %d, amount %d\n", b, amount);
    return 0;
}
