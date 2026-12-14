#include <stdio.h>

int main(void) {
    int amounts[3][4] = {0};

    printf("Table: %zu bytes\n", sizeof(amounts));
    printf("One row: %zu bytes\n", sizeof(amounts[0]));
    printf("One element: %zu bytes\n", sizeof(amounts[0][0]));
    return 0;
}
