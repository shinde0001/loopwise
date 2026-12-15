#include <assert.h>
#include <stdio.h>

struct record {
    char kind;
    int id;
    char flag;
    int amount;
};

static_assert(sizeof(struct record) == 12, "the log file expects records of 12 bytes");

int main(void) {
    struct record r = { .kind = 'W', .flag = 'Y' };
    scanf("%d %d", &r.id, &r.amount);
    printf("%c %d %c %d\n", r.kind, r.id, r.flag, r.amount);
    printf("Bytes: %zu\n", sizeof r);
    return 0;
}
