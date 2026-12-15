#include <stdio.h>

struct record {
    double fee;
    int amount;
    char kind;
    char done;
};

int main(void) {
    printf("%zu\n", sizeof(struct record));
    return 0;
}
