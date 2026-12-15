#include <stdio.h>
#include <string.h>

enum kind { KIND_WITHDRAWAL, KIND_ERROR };

struct transaction {
    enum kind kind;
    union {
        int amount;
        char code[8];
    } data;
};

int main(void) {
    struct transaction t;

    t.kind = KIND_WITHDRAWAL;
    t.data.amount = 50;
    t.kind = KIND_ERROR;
    strcpy(t.data.code, "E-JAM");
    if (t.kind == KIND_ERROR) {
        printf("Error %s\n", t.data.code);
    }
    return 0;
}
