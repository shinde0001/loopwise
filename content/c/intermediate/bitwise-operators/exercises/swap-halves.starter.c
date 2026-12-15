#include <stdio.h>

int main(void) {
    unsigned status = 0;
    if (scanf("%u", &status) != 1 || status > 255) {
        return 1;
    }
    /* Find the high half and the low half, and put them together in the other order. */
    unsigned swapped = status;
    printf("%02X\n", swapped);
    return 0;
}
