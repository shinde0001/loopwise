#include <stdio.h>

enum kind { KIND_WITHDRAWAL, KIND_DEPOSIT, KIND_PIN_CHANGE };

struct transaction {
    enum kind kind;
    int amount;
    int new_pin;
    char done;
};

int main(void) {
    struct transaction t;

    printf("Members: %zu bytes\n", sizeof t.kind + sizeof t.amount + sizeof t.new_pin + sizeof t.done);
    printf("Struct:  %zu bytes\n", sizeof t);
    return 0;
}
