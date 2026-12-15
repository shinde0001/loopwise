#include <stdio.h>

struct customer {
    char name[20];
    int balance;
};

int main(void) {
    struct customer list[10];
    int n = 0;
    int total = 0;
    int poorest = 0;

    scanf("%d", &n);
    for (int i = 0; i < n && i < 10; i++) {
        scanf("%19s %d", list[i].name, &list[i].balance);
        total = total + list[i].balance;
        if (list[i].balance < list[poorest].balance) {
            poorest = i;
        }
    }
    printf("Total: %d\n", total);
    printf("Lowest: %s\n", list[poorest].name);
    return 0;
}
