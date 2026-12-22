#include <stdio.h>
#include <string.h>

#define MAX 20
#define WORD 40

int main(void) {
    char base[MAX][WORD], ours[MAX][WORD], theirs[MAX][WORD];
    int n = 0;
    if (scanf("%d", &n) != 1 || n < 1 || n > MAX) {
        return 1;
    }
    for (int i = 0; i < n; i++) {
        if (scanf("%39s %39s %39s", base[i], ours[i], theirs[i]) != 3) {
            return 1;
        }
    }
    /* For each line, decide as in the lesson. Print the merged line. When both sides changed it in different ways, print
       <<<<<<< ours, then our line, then =======, then their line, then >>>>>>> theirs (each on its own line).
       At the end print "conflicts: N". */
    int conflicts = 0;
    for (int i = 0; i < n; i++) {
        if (strcmp(ours[i], theirs[i]) == 0 || strcmp(theirs[i], base[i]) == 0) {
            printf("%s\n", ours[i]);
        } else if (strcmp(ours[i], base[i]) == 0) {
            printf("%s\n", theirs[i]);
        } else {
            conflicts++;
            printf("<<<<<<< ours\n%s\n=======\n%s\n>>>>>>> theirs\n", ours[i], theirs[i]);
        }
    }
    printf("conflicts: %d\n", conflicts);
    return 0;
}
