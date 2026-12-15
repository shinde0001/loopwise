#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct customer {
    char name[20];
    int balance;
};

// Write the comparison function for qsort here.

int main(void) {
    int n = 0;

    scanf("%d", &n);
    struct customer *list = malloc(n * sizeof *list);
    if (list == NULL) {
        return 1;
    }
    for (int i = 0; i < n; i++) {
        scanf("%19s %d", list[i].name, &list[i].balance);
    }
    // Sort the list here.
    for (int i = 0; i < n; i++) {
        printf("%s %d\n", list[i].name, list[i].balance);
    }
    free(list);
    return 0;
}
