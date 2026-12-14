#include <stdio.h>

int main(void) {
    printf("Right: [%6d]\n", 42);
    printf("Left:  [%-6d]\n", 42);
    printf("Zeros: [%06d]\n", 42);
    printf("Cents: [%8.2f]\n", 19.5);
    return 0;
}
