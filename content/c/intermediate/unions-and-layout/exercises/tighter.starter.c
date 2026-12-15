#include <stdio.h>

struct record {
    char kind;
    double fee;
    char done;
    int amount;
};

int main(void) {
    printf("%zu\n", sizeof(struct record));
    return 0;
}
