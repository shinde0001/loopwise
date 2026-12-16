#include <stdio.h>

static int checks = 0;
static int failures = 0;

int main(void) {
    /* The checks are missing: somebody deleted them by mistake. */
    printf("%d checks, %d failed\n", checks, failures);
    return failures == 0 ? 0 : 1;
}
