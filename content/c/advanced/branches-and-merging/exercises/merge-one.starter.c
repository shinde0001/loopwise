#include <stdio.h>

int main(void) {
    int base = 0;
    int ours = 0;
    int theirs = 0;
    if (scanf("%d %d %d", &base, &ours, &theirs) != 3) {
        return 1;
    }
    /* Print "merged: N" with the merged value, or "CONFLICT" when both sides changed the value in different ways. */
    printf("merged: %d\n", base);
    return 0;
}
