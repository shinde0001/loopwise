#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *items = malloc(4 * sizeof *items);
    int size = 0;
    if (items == NULL) {
        return 1;
    }
    size--;
    printf("last item: %d\n", items[size]);
    free(items);
    return 0;
}
