#include <stdio.h>
#include <stddef.h>

/* The shelf holds 5 items. A customer asks for `wanted` items. A negative number means that the customer returns items, and then there is always enough. */
static int enough(int wanted, size_t stock) {
    return wanted < 0 || stock >= (size_t)wanted;
}

int main(void) {
    int wanted = 0;
    if (scanf("%d", &wanted) != 1) {
        return 1;
    }
    printf("%s\n", enough(wanted, 5) ? "enough" : "not enough");
    return 0;
}
