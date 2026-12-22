#include <errno.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    FILE *f = fopen("/work/missing.txt", "r");
    if (f == NULL) {
        printf("fopen failed: %s\n", strerror(errno));
    }
    long v = strtol("42", NULL, 10);
    printf("a good call gave %ld, and errno is still set: %s\n", v, errno != 0 ? "yes" : "no");
    return 0;
}
