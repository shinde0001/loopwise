#include <stdio.h>
#include <errno.h>
#include <string.h>

int main(void) {
    FILE *out = fopen("/dev/full", "w");
    if (out == NULL) {
        perror("/dev/full");
        return 1;
    }
    int written = fprintf(out, "Nora 240\n");
    printf("fprintf returned %d\n", written);
    if (fclose(out) == EOF) {
        int code = errno;
        printf("fclose failed: %s\n", strerror(code));
        return 1;
    }
    printf("Saved\n");
    return 0;
}
