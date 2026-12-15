#include <stdio.h>
#include <stddef.h>

struct record {
    char kind;
    int amount;
    char done;
};

int main(void) {
    printf("size %zu\n", sizeof(struct record));
    printf("amount at %zu\n", offsetof(struct record, amount));
    return 0;
}
