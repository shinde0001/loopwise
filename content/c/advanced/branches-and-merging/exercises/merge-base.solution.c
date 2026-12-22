#include <stdio.h>

#define MAX 50

int main(void) {
    int parent[MAX];
    int n = 0;
    int a = 0;
    int b = 0;
    if (scanf("%d", &n) != 1 || n < 1 || n > MAX) {
        return 1;
    }
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &parent[i]) != 1) {
            return 1;
        }
    }
    if (scanf("%d %d", &a, &b) != 2) {
        return 1;
    }
    /* parent[i] is the parent of commit i, or -1. a and b are the tips of two branches.
       Find the merge base: the nearest commit that is an ancestor of both tips (a tip is its own ancestor).
       Print "merge base: X". Then print "already up to date" if X is b, "fast-forward" if X is a (and not b),
       and "needs a merge commit" in every other case. */
    int seen[MAX] = {0};
    for (int i = a; i >= 0; i = parent[i]) {
        seen[i] = 1;
    }
    int base = b;
    while (base >= 0 && !seen[base]) {
        base = parent[base];
    }
    printf("merge base: %d\n", base);
    if (base == b) {
        printf("already up to date\n");
    } else if (base == a) {
        printf("fast-forward\n");
    } else {
        printf("needs a merge commit\n");
    }
    return 0;
}
