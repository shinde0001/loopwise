#include <stdio.h>

int main(void) {
    int base = 2;
    int ours = 4;
    int theirs = 2;
    if (ours == theirs) {
        printf("same change: %d\n", ours);
    } else if (ours == base) {
        printf("take theirs: %d\n", theirs);
    } else if (theirs == base) {
        printf("take ours: %d\n", ours);
    } else {
        printf("CONFLICT: ours %d, theirs %d\n", ours, theirs);
    }
    return 0;
}
