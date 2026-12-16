#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int cents;
    struct Node *next;
} Node;

int lines_of_walk(Node *first, const char *block) {
    int lines = 0;
    long last = -1;
    for (Node *p = first; p != NULL; p = p->next) {
        long line = ((const char *)p - block) / 64;
        if (line != last) {
            lines++;
            last = line;
        }
    }
    return lines;
}

int main(void) {
    enum { N = 1000, DENSE = sizeof(Node), SPREAD = 128 };
    char *block = aligned_alloc(64, N * SPREAD);
    if (block == NULL) {
        return 1;
    }
    for (int pass = 0; pass < 2; pass++) {
        size_t step = pass == 0 ? DENSE : SPREAD;
        Node *first = NULL;
        for (int k = N - 1; k >= 0; k--) {
            Node *node = (Node *)(block + k * step);
            node->cents = k;
            node->next = first;
            first = node;
        }
        printf("%s: %d lines for %d nodes\n", pass == 0 ? "nodes side by side" : "nodes far apart", lines_of_walk(first, block), N);
    }
    free(block);
    return 0;
}
