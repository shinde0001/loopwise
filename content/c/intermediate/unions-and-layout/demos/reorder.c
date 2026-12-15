#include <stdio.h>

struct careless {
    char kind;
    double fee;
    char done;
    int amount;
};

struct careful {
    double fee;
    int amount;
    char kind;
    char done;
};

int main(void) {
    printf("careless: %zu bytes\n", sizeof(struct careless));
    printf("careful:  %zu bytes\n", sizeof(struct careful));
    printf("A million careless ones: %zu bytes\n", 1000000 * sizeof(struct careless));
    return 0;
}
