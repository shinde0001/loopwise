#include <stdio.h>
#include <stdlib.h>

// Returns a NEW block with the na + nb values of a and b, in ascending order.
// a and b are both sorted already. They are only borrowed: do not free them.
// The caller owns the result and must free it. NULL means: no memory.
int *merge(const int *a, int na, const int *b, int nb) {
    int *result = malloc((na + nb) * sizeof *result);
    if (result == NULL) {
        return NULL;
    }
    int i = 0;
    int j = 0;
    int k = 0;
    while (i < na && j < nb) {
        if (a[i] <= b[j]) {
            result[k] = a[i];
            i++;
        } else {
            result[k] = b[j];
            j++;
        }
        k++;
    }
    while (i < na) {
        result[k] = a[i];
        i++;
        k++;
    }
    while (j < nb) {
        result[k] = b[j];
        j++;
        k++;
    }
    return result;
}

// Reads a count and that many values into a new block. The caller owns it.
int *read_list(int *n) {
    if (scanf("%d", n) != 1 || *n < 1) {
        return NULL;
    }
    int *list = malloc(*n * sizeof *list);
    if (list == NULL) {
        return NULL;
    }
    for (int i = 0; i < *n; i++) {
        scanf("%d", &list[i]);
    }
    return list;
}

int main(void) {
    int na = 0;
    int nb = 0;
    int *morning = read_list(&na);
    if (morning == NULL) {
        return 1;
    }
    int *evening = read_list(&nb);
    if (evening == NULL) {
        free(morning);
        return 1;
    }
    int *day = merge(morning, na, evening, nb);
    if (day == NULL) {
        free(morning);
        free(evening);
        return 1;
    }
    for (int i = 0; i < na + nb; i++) {
        printf("%d ", day[i]);
    }
    printf("\n");
    free(day);
    free(evening);
    free(morning);

    return 0;
}
