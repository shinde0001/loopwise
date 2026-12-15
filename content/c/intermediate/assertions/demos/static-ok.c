#include <assert.h>
#include <stdio.h>

struct record {
    int id;
    int amount;
};

static_assert(sizeof(struct record) == 8, "a record must be 8 bytes in the file");

int main(void) {
    printf("A record has %zu bytes\n", sizeof(struct record));
    return 0;
}
