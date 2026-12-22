#include <stdio.h>

int balance = 500;
int err = 0;

int process(int a, int b, int c) {
    if (a == 1) {
        if (c) b = b + 2;
        if (b > balance) {
            err = 3;
            printf("not enough\n");
            return 0;
        }
        balance = balance - b;
        return 1;
    }
    if (a == 2) {
        balance = balance + b;
        return 1;
    }
    err = 1;
    return 0;
}

int main(void) {
    int a;
    int b;
    int c;
    if (scanf("%d %d %d", &a, &b, &c) != 3) return 1;
    int ok = process(a, b, c);
    printf("%s, balance %d, err %d\n", ok ? "ok" : "refused", balance, err);
    return 0;
}
