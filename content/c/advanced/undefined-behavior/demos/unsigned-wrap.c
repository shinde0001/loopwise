#include <limits.h>
#include <stdio.h>

int main(void) {
    unsigned int tickets = UINT_MAX;
    tickets = tickets + 1;
    printf("%u\n", tickets);
    return 0;
}
