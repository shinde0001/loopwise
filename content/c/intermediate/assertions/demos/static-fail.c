#include <assert.h>
#include <stdio.h>

struct record {
    int id;
    int amount;
    char kind;
};

static_assert(sizeof(struct record) == 9, "a record must be 9 bytes in the file");

int main(void) {
    printf("A record has %zu bytes\n", sizeof(struct record));
    return 0;
}
