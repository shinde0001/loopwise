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

/* Builds the text "head+body" in a new block and gives it to the caller through *out.
   Step 1 and 2 reserve two temporary blocks (the parts), step 3 reserves the result.
   On REPORT_OK the caller owns *out and frees it. The two temporary blocks are always freed.
   On REPORT_NO_MEMORY nothing stays allocated and *out is NULL. */
ReportStatus report_build(char **out) {
    *out = NULL;
    char *head = grab(1, 50);
    char *body = grab(2, 50);
    char *result = grab(3, 100);
    if (head == NULL || body == NULL || result == NULL) return REPORT_NO_MEMORY;
    strcpy(head, "head");
    strcpy(body, "body");
    snprintf(result, 100, "%s+%s", head, body);
    drop(head);
    drop(body);
    *out = result;
    return REPORT_OK;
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
