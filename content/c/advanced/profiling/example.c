#include <stdio.h>
#include <stdlib.h>

#define ACCOUNTS 1000
#define PAYMENTS 20000
#define BRANCHES 5

struct account {
    int id;
    long balance;
};

static struct account accounts[ACCOUNTS];
static int ids[PAYMENTS];
static long calls_find, looks, calls_fee, lines_written;

static long fee_for(long amount) {
    calls_fee++;
    return amount <= 100 ? 2 : amount / 20;
}

static int find_account(int id) {
    calls_find++;
    for (int i = 0; i < ACCOUNTS; i++) {
        looks++;
        if (accounts[i].id == id) {
            return i;
        }
    }
    return -1;
}

static void build(void) {
    for (int i = 0; i < ACCOUNTS; i++) {
        accounts[i].id = 1000 + i * 3;
        accounts[i].balance = 1000000;
    }
    unsigned seed = 12345;
    for (int p = 0; p < PAYMENTS; p++) {
        seed = seed * 1103515245u + 12345u;
        ids[p] = 1000 + (int)((seed >> 16) % ACCOUNTS) * 3;
    }
}

static long apply_payments(void) {
    long fees = 0;
    for (int p = 0; p < PAYMENTS; p++) {
        int at = find_account(ids[p]);
        long amount = 50 + (p % 400);
        long fee = fee_for(amount);
        accounts[at].balance -= amount + fee;
        fees += fee;
    }
    return fees;
}

static long write_report(char *out, size_t size) {
    long total = 0;
    size_t used = 0;
    for (int i = 0; i < ACCOUNTS; i++) {
        int n = snprintf(out + used, size - used, "%d %ld\n", accounts[i].id, accounts[i].balance);
        used += (size_t)n;
        total += accounts[i].balance;
        lines_written++;
    }
    return total;
}

int main(void) {
    build();
    long fees = apply_payments();
    char *out = malloc(1 << 20);
    if (out == NULL) {
        return 1;
    }
    long total = 0;
    for (int b = 0; b < BRANCHES; b++) {
        total = write_report(out, 1 << 20);
    }
    printf("fees %ld, total %ld\n", fees, total);
    printf("find_account: %ld calls, %ld looks\n", calls_find, looks);
    printf("fee_for: %ld calls\n", calls_fee);
    printf("report lines written: %ld\n", lines_written);
    free(out);
    return 0;
}
