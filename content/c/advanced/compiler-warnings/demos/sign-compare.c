#include <stdio.h>
#include <stddef.h>

int main(void) {
    size_t cash = 3;
    int debt = -1;
    if (debt < cash) {
        printf("the debt is smaller\n");
    } else {
        printf("the debt is NOT smaller\n");
    }
    return 0;
}
