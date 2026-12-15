#include <stdio.h>
#include <stddef.h>

struct record {
    char kind;
    int amount;
    char done;
};

int main(void) {
    printf("kind   at %zu\n", offsetof(struct record, kind));
    printf("amount at %zu\n", offsetof(struct record, amount));
    printf("done   at %zu\n", offsetof(struct record, done));
    printf("size      %zu\n", sizeof(struct record));
    return 0;
}
