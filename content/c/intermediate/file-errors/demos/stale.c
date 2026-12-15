#include <stdio.h>
#include <errno.h>
#include <string.h>

int main(void) {
    FILE *old = fopen("old.txt", "r");
    if (old != NULL) {
        fclose(old);
    }

    FILE *out = fopen("new.txt", "w");
    if (errno != 0) {
        printf("Cannot open new.txt: %s\n", strerror(errno));
    }
    if (out != NULL) {
        fprintf(out, "Nora 240\n");
        fclose(out);
        printf("But new.txt was written\n");
    }
    return 0;
}
