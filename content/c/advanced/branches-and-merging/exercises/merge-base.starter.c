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
    printf("merge base: %d\n", -1);
    return 0;
}
