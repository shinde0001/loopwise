#include <stdio.h>

typedef enum {
    OP_PAY_OUT = 1,
    OP_DEPOSIT = 2
} Operation;

enum {
    ERR_NONE = 0,
    ERR_BAD_OPERATION = 1,
    ERR_NOT_ENOUGH = 3
};

#define FEE 2

int balance = 500;
int err = ERR_NONE;

int cashbox_apply(Operation op, int amount, int with_fee) {
    if (op == OP_PAY_OUT) {
        if (with_fee) amount = amount + FEE;
        if (amount > balance) {
            err = ERR_NOT_ENOUGH;
            printf("not enough\n");
            return 0;
        }
        balance = balance - amount;
        return 1;
    }
    if (op == OP_DEPOSIT) {
        balance = balance + amount;
        return 1;
    }
    err = ERR_BAD_OPERATION;
    return 0;
}

int main(void) {
    int op;
    int amount;
    int with_fee;
    if (scanf("%d %d %d", &op, &amount, &with_fee) != 3) return 1;
    int ok = cashbox_apply((Operation)op, amount, with_fee);
    printf("%s, balance %d, err %d\n", ok ? "ok" : "refused", balance, err);
    return 0;
}
