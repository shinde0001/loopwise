#include <stdio.h>

/* The text of customer.h, pasted by #include "customer.h" in report.h */
#ifndef CUSTOMER_H
#define CUSTOMER_H
struct customer {
    int id;
    int balance;
};
#endif

/* The text of customer.h again, pasted by #include "customer.h" in main.c */
#ifndef CUSTOMER_H
#define CUSTOMER_H
struct customer {
    int id;
    int balance;
};
#endif

int main(void) {
    struct customer c = { 0, 0 };
    scanf("%d %d", &c.id, &c.balance);
    printf("Customer %d has %d\n", c.id, c.balance);
    return 0;
}
