#include <stdio.h>

int main(void) {
    int *p = NULL;

    if (p == NULL) {
        int amount = 50;
        p = &amount;
    }
    printf("%d\n", *p);
    return 0;
}
