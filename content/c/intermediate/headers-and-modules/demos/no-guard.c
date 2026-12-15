// file: fees.h
struct fee_rule {
    int percent;
    int minimum;
};
int fee_with(const struct fee_rule *rule, int amount);
// file: account.h
#include "fees.h"
struct account {
    int balance;
    struct fee_rule rule;
};
// file: fees.c
#include "fees.h"

int fee_with(const struct fee_rule *rule, int amount) {
    int fee = amount * rule->percent / 100;
    return fee < rule->minimum ? rule->minimum : fee;
}
// file: main.c
#include <stdio.h>
#include "fees.h"
#include "account.h"

int main(void) {
    struct account a = { 2000, { 2, 25 } };
    printf("Fee: %d cents\n", fee_with(&a.rule, a.balance));
    return 0;
}
