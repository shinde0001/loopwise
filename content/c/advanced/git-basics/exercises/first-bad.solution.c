#include <stdio.h>
#include <string.h>

int main(void) {
    int n = 0;
    char works[200];
    if (scanf("%d %199s", &n, works) != 2 || n < 2 || (int)strlen(works) != n) {
        return 1;
    }
    /* works[i] is '1' if commit i works and '0' if it is broken. Commit 0 works, the last one is broken.
       Find the first broken commit with a binary search, and count how many commits you tested. */
    int good = 0;
    int bad = n - 1;
    int checks = 0;
    while (bad - good > 1) {
        int middle = (good + bad) / 2;
        checks++;
        if (works[middle] == '1') {
            good = middle;
        } else {
            bad = middle;
        }
    }
    printf("first bad commit: %d (found in %d checks)\n", bad, checks);
    return 0;
}
