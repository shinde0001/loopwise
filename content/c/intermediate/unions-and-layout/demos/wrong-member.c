#include <stdio.h>

enum kind { KIND_WITHDRAWAL, KIND_ERROR };

struct transaction {
    enum kind kind;
    union {
        int amount;
        char code[8];
    } data;
};

int main(void) {
    struct transaction t = {.kind = KIND_ERROR, .data.code = "E-JAM"};
    int total = 0;

    total = total + t.data.amount;
    printf("Paid out today: %d\n", total);
    return 0;
}
