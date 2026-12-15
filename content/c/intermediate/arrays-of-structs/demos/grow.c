#include <stdio.h>
#include <stdlib.h>

struct customer {
    char name[20];
    int balance;
};

int main(void) {
    struct customer *list = NULL;
    int count = 0;
    int capacity = 0;
    struct customer c;

    while (scanf("%19s %d", c.name, &c.balance) == 2) {
        if (count == capacity) {
            int bigger = capacity == 0 ? 2 : capacity * 2;
            struct customer *more = realloc(list, bigger * sizeof *more);
            if (more == NULL) {
                free(list);
                return 1;
            }
            list = more;
            capacity = bigger;
        }
        list[count] = c;
        count++;
    }
    for (int i = 0; i < count; i++) {
        printf("%s %d\n", list[i].name, list[i].balance);
    }
    printf("%d customers, room for %d\n", count, capacity);
    free(list);
    return 0;
}
