#include <stdio.h>

int main(void) {
    unsigned char counter = 254;

    counter = counter + 1;
    printf("%d\n", counter);
    counter = counter + 1;
    printf("%d\n", counter);
    return 0;
}
