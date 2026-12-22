#include <stdio.h>
#include <stdlib.h>
#include <string.h>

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

typedef enum {
    REPORT_OK,
    REPORT_NO_MEMORY
} ReportStatus;

ReportStatus report_build(char **out) {
    ReportStatus status = REPORT_NO_MEMORY;
    char *head = NULL;
    char *body = NULL;
    char *result = NULL;
    *out = NULL;
    head = grab(1, 50);
    if (head == NULL) goto done;
    body = grab(2, 50);
    if (body == NULL) goto done;
    result = grab(3, 100);
    if (result == NULL) goto done;
    strcpy(head, "head");
    strcpy(body, "body");
    snprintf(result, 100, "%s+%s", head, body);
    *out = result;
    result = NULL;
    status = REPORT_OK;
done:
    drop(result);
    drop(body);
    drop(head);
    return status;
}

int main(void) {
    if (scanf("%d", &fail_step) != 1) return 1;
    char *text = NULL;
    ReportStatus st = report_build(&text);
    if (st == REPORT_OK) {
        printf("ok: %s, still allocated: %d\n", text, allocated);
        drop(text);
        printf("after free: %d\n", allocated);
    } else {
        printf("no memory, still allocated: %d, out is %s\n", allocated, text == NULL ? "NULL" : "set");
    }
    return 0;
}
