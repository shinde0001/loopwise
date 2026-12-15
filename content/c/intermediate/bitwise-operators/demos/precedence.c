#include <stdio.h>

int main(void) {
    unsigned status = 0x29;
    if (status & 0x04 == 0) {
        printf("Bit 2 is off\n");
    } else {
        printf("Bit 2 is on\n");
    }
    return 0;
}
