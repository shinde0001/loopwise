#include <stdio.h>
#include <stdlib.h>

int *new_counter(int start) {
    int *counter = malloc(sizeof *counter);
    if (counter == NULL) {
        return NULL;
    }
    *counter = start;
    return counter;
}

int main(void) {
    int *first = new_counter(10);
    int *second = new_counter(20);
    if (first == NULL || second == NULL) {
        return 1;
    }
    printf("%d %d\n", *first, *second);
    free(first);
    free(second);
    return 0;
}
