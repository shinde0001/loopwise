#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int balances[3] = {120, 40, 300};
    int *p = balances;

    free(p);
    printf("Freed\n");
    return 0;
}
