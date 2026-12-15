#include <stdio.h>

enum kind { KIND_WITHDRAWAL, KIND_ERROR };

struct transaction {
    enum kind kind;
    union {
        int amount;
        char code[8];
    } data;
};

void show(const struct transaction *t) {
    switch (t->kind) {
    case KIND_WITHDRAWAL:
        printf("Withdrawal of %d\n", t->data.amount);
        break;
    case KIND_ERROR:
        printf("Error %s\n", t->data.code);
        break;
    }
}

int main(void) {
    struct transaction log[] = {
        {.kind = KIND_WITHDRAWAL, .data.amount = 50},
        {.kind = KIND_ERROR, .data.code = "E-JAM"},
    };

    for (int i = 0; i < 2; i++) {
        show(&log[i]);
    }
    printf("%zu bytes each\n", sizeof log[0]);
    return 0;
}
