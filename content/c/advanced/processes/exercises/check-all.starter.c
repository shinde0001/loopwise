#include <stdio.h>
#include <sys/wait.h>
#include <unistd.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1 || n < 1 || n > 10) {
        return 1;
    }
    int amounts[10];
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &amounts[i]) != 1) {
            return 1;
        }
    }
    /* TODO: start one child for each amount, and keep every pid in an array.
       A child leaves with code 0 if its amount is from 1 to 500, otherwise with code 1.
       Only after all children are started, wait for them in order with waitpid
       and print "Amount 40: ok" or "Amount 900: refused". */
    return 0;
}
