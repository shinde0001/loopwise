#include <stdio.h>
#include <string.h>

#define LINES 6

int main(void) {
    const char *base[LINES] = {"int fee_for(int amount) {", "    if (amount <= 100) {", "        return 2;", "    }", "    return amount / 20;", "}"};
    const char *ours[LINES] = {"int fee_for(int amount) {", "    if (amount <= 100) {", "        return 4;", "    }", "    return amount / 20;", "}"};
    const char *theirs[LINES] = {"int fee_for(int amount) {", "    if (amount <= 100) {", "        return 3;", "    }", "    return amount / 25;", "}"};
    int conflicts = 0;
    for (int i = 0; i < LINES; i++) {
        int same_as_ours = strcmp(base[i], ours[i]) == 0;
        int same_as_theirs = strcmp(base[i], theirs[i]) == 0;
        if (strcmp(ours[i], theirs[i]) == 0 || same_as_theirs) {
            printf("%s\n", ours[i]);
        } else if (same_as_ours) {
            printf("%s\n", theirs[i]);
        } else {
            conflicts++;
            printf("<<<<<<< ours\n%s\n=======\n%s\n>>>>>>> theirs\n", ours[i], theirs[i]);
        }
    }
    fprintf(stderr, "%d conflict(s)\n", conflicts);
    return 0;
}
