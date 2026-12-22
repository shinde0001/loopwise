#include <stdio.h>
#include <string.h>

/* Our toy decides line by line. It never looks at the lines around. */
int main(void) {
    const char *base[3] = {"a", "b", "c"};
    const char *ours[3] = {"a", "B", "c"};
    const char *theirs[3] = {"a", "b", "C"};
    for (int i = 0; i < 3; i++) {
        int ours_changed = strcmp(ours[i], base[i]) != 0;
        int theirs_changed = strcmp(theirs[i], base[i]) != 0;
        if (ours_changed && theirs_changed) {
            printf("conflict\n");
        } else if (ours_changed) {
            printf("%s\n", ours[i]);
        } else {
            printf("%s\n", theirs[i]);
        }
    }
    return 0;
}
