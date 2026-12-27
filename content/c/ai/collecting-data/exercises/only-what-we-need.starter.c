#include <stdio.h>

int main(void) {
    char name[32], place[16];
    long account;
    int label;
    int number = 0;
    while (scanf("%31s %ld %d %15s", name, &account, &label, place) == 4) {
        number++;
        printf("%s %ld %d %s\n", name, account, label, place);
    }
    printf("%d slips\n", number);
    return 0;
}
