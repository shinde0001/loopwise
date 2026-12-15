#include <stdio.h>

/* The text of customer.h, pasted by the first #include */
struct customer {
    int id;
    int balance;
};

/* The text of customer.h, pasted by a second #include */
struct customer {
    int id;
    int balance;
};

int main(void) {
    struct customer c = { 7, 240 };
    printf("%d %d\n", c.id, c.balance);
    return 0;
}
