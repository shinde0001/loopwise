#include <stdio.h>

int main(void) {
    unsigned char a = 200;
    unsigned char b = 100;
    unsigned char total = a + b;
    int sum = a + b;
    printf("in one byte: %d\n", total);
    printf("in an int:   %d\n", sum);
    return 0;
}
