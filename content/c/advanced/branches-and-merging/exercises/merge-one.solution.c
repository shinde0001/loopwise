#include <stdio.h>

int main(void) {
    int base = 0;
    int ours = 0;
    int theirs = 0;
    if (scanf("%d %d %d", &base, &ours, &theirs) != 3) {
        return 1;
    }
    /* Print "merged: N" with the merged value, or "CONFLICT" when both sides changed the value in different ways. */
    if (ours == theirs) {
        printf("merged: %d\n", ours);
    } else if (ours == base) {
        printf("merged: %d\n", theirs);
    } else if (theirs == base) {
        printf("merged: %d\n", ours);
    } else {
        printf("CONFLICT\n");
    }
    return 0;
}
