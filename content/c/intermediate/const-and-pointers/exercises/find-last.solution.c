#include <stdio.h>

// Returns the address of the last element from `from` up to `end`
// that is equal to value, or NULL if there is none.
const int *find_last(const int *from, const int *end, int value) {
    const int *p = end;

    while (p > from) {
        p--;
        if (*p == value) {
            return p;
        }
    }
    return NULL;
}

int main(void) {
    int amounts[50] = {0};
    int n = 0;
    int value = 0;

    scanf("%d", &n);
    if (n < 0 || n > 50) {
        n = 0;
    }
    for (int i = 0; i < n; i++) {
        scanf("%d", &amounts[i]);
    }
    scanf("%d", &value);
    const int *last = find_last(amounts, amounts + n, value);
    if (last == NULL) {
        printf("Not found\n");
    } else {
        printf("Last at %td\n", last - amounts);
    }
    return 0;
}
