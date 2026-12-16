#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *fee = malloc(sizeof *fee);
    if (fee == NULL) {
        return 1;
    }
    *fee = 5;
    free(fee);
    printf("%d\n", *fee);
    return 0;
}
