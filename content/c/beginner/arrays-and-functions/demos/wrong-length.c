#include <stdio.h>

int count(const int a[]) {
    return sizeof(a) / sizeof(a[0]);
}

int main(void) {
    int amounts[31] = {0};

    printf("The function says: %d\n", count(amounts));
    return 0;
}
