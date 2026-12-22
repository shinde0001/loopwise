#include <stdio.h>
#include <stdlib.h>

static int allocated = 0;
static int fail_step = 0;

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

typedef struct {
    char *journal;
    char *work;
} Session;

static void session_close(Session *s) {
    if (s == NULL) return;
    drop(s->journal);
    drop(s->work);
    drop(s);
}

Session *session_open(void) {
    Session *s = grab(1, sizeof *s);
    if (s == NULL) return NULL;
    s->journal = NULL;
    s->work = NULL;
    s->journal = grab(2, 100);
    if (s->journal == NULL) goto fail;
    s->work = grab(3, 100);
    if (s->work == NULL) goto fail;
    return s;
fail:
    session_close(s);
    return NULL;
}

int main(void) {
    if (scanf("%d", &fail_step) != 1) return 1;
    Session *s = session_open();
    printf("%s, still allocated: %d\n", s != NULL ? "opened" : "failed", allocated);
    if (s != NULL) {
        session_close(s);
        printf("after close: %d\n", allocated);
    }
    return 0;
}
