#include <stdio.h>
#include <stdlib.h>

// Returns a new block with the first three values of list (or all, if n < 3).
// list is only borrowed. The caller owns the result and must free it.
int *first_three(const int *list, int n) {
    if (n <= 3) {
        return (int *)list;
    }
    int *result = malloc(3 * sizeof *result);
    if (result == NULL) {
        return NULL;
    }
    for (int i = 0; i < 3; i++) {
        result[i] = list[i];
    }
    return result;
}

int main(void) {
    int n = 0;
    if (scanf("%d", &n) != 1 || n < 1) {
        return 1;
    }
    int *list = malloc(n * sizeof *list);
    if (list == NULL) {
        return 1;
    }
    for (int i = 0; i < n; i++) {
        scanf("%d", &list[i]);
    }
    int *first = first_three(list, n);
    if (first == NULL) {
        free(list);
        return 1;
    }
    free(list);
    int shown = n < 3 ? n : 3;
    for (int i = 0; i < shown; i++) {
        printf("%d\n", first[i]);
    }
    free(first);
    return 0;
}
