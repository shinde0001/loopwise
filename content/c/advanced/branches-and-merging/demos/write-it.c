#include <stdio.h>
#include <string.h>

int main(void) {
    const char *base = "return 2;";
    const char *ours = "return 4;";
    const char *theirs = "return 3;";
    if (strcmp(ours, theirs) == 0) {
        printf("same change: %s\n", ours);
    } else if (strcmp(ours, base) == 0) {
        printf("take theirs: %s\n", theirs);
    } else if (strcmp(theirs, base) == 0) {
        printf("take ours: %s\n", ours);
    } else {
        printf("CONFLICT: ours %s, theirs %s\n", ours, theirs);
    }
    return 0;
}
