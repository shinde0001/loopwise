#include <stdio.h>

int main(void) {
    int n = 0;
    if (scanf("%d", &n) != 1 || n < 1 || n > 32) {
        return 1;
    }
    unsigned packed = 0;
    for (int i = 0; i < n; i++) {
        int value = 0;
        if (scanf("%d", &value) != 1) {
            return 1;
        }
        if (value != 0) {
            packed |= 1u << i;
        }
    }
    printf("0x%X (%u)\n", packed, packed);
    return 0;
}
