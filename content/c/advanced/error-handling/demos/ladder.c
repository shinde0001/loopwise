#include <stdio.h>
#include <stdlib.h>

static int allocated = 0;
static int fail_step = 3;

static void *grab(int step, size_t size) {
    if (step == fail_step) return NULL;
    allocated++;
    return malloc(size);
}

static void drop(void *p) {
    if (p != NULL) {
        allocated--;
        free(p);
    }
}

int make_report(void) {
    int status = -1;
    char *a = grab(1, 50);
    if (a == NULL) goto done;
    char *b = grab(2, 50);
    if (b == NULL) goto free_a;
    char *c = grab(3, 50);
    if (c == NULL) goto free_b;
    snprintf(a, 50, "head");
    snprintf(b, 50, "body");
    snprintf(c, 50, "%s+%s", a, b);
    printf("report: %s\n", c);
    status = 0;
    drop(c);
free_b:
    drop(b);
free_a:
    drop(a);
done:
    return status;
}

int main(void) {
    fail_step = 3;
    int status = make_report();
    printf("status %d, still allocated: %d\n", status, allocated);
    return 0;
}
