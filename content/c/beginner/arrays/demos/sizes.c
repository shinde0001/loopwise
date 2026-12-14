#include <stdio.h>

int main(void) {
    int amounts[] = {120, 40, 300, 0, 75};
    int length = sizeof(amounts) / sizeof(amounts[0]);

    printf("The array: %zu bytes\n", sizeof(amounts));
    printf("One element: %zu bytes\n", sizeof(amounts[0]));
    printf("Elements: %d\n", length);
    return 0;
}
