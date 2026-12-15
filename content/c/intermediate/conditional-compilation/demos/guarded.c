#include <stdio.h>

/* The text of customer.h, pasted by the first #include */
#ifndef CUSTOMER_H
#define CUSTOMER_H
struct customer {
    int id;
    int balance;
};
#endif

/* The text of customer.h, pasted by a second #include */
#ifndef CUSTOMER_H
#define CUSTOMER_H
struct customer {
    int id;
    int balance;
};
#endif

int main(void) {
    struct customer c = { 7, 240 };
    printf("%d %d\n", c.id, c.balance);
    return 0;
}
