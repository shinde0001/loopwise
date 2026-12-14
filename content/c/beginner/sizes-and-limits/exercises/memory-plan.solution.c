#include <stdio.h>

int main(void) {
    size_t one = sizeof(long long) + sizeof(int) + sizeof(char);

    printf("One account: %zu bytes\n", one);
    printf("1000 accounts: %zu bytes\n", 1000 * one);
    return 0;
}
