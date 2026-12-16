#include <stdio.h>

int main(void) {
    int i;
    scanf("%d", &i);
    // In an array that holds a heap, find the places of the parent and of the two children of place i.
    printf("Parent: %d, left: %d, right: %d\n", i, i, i);
    return 0;
}
